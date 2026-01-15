from fastapi import APIRouter, Depends, HTTPException, UploadFile, File, BackgroundTasks, Form
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from typing import List, Optional
from .. import models, schemas, database, auth
from ..services.ocr_service import ocr_service
from ..services.ai_service import ai_service
import shutil
import os
import uuid

router = APIRouter(prefix="/report", tags=["Reports"])

UPLOAD_DIR = "backend/uploads"

async def process_report_task(report_id: int, db_session_maker):
    """
    Background task to process the report: OCR -> AI -> Update DB
    """
    async with db_session_maker() as db:
        result = await db.execute(select(models.Report).where(models.Report.id == report_id))
        report = result.scalars().first()
        if not report:
            return

        try:
            # 1. OCR
            extracted_text = await ocr_service.extract_text(report.file_path)
            report.original_text = extracted_text
            
            # 2. AI
            ai_result = await ai_service.simplify_report(extracted_text, report.language)
            report.simplified_text = ai_result["simplified_text"]
            report.anomalies = ai_result["anomalies"]
            
            report.status = "completed"
            await db.commit()
        except Exception as e:
            print(f"Error processing report {report_id}: {e}")
            report.status = "failed"
            await db.commit()

@router.post("/upload", response_model=schemas.ReportResponse)
async def upload_report(
    background_tasks: BackgroundTasks,
    file: UploadFile = File(...),
    language: str = Form("English"),
    current_user: models.User = Depends(auth.get_current_user),
    db: AsyncSession = Depends(database.get_db)
):
    # Validate file
    if not file.filename.lower().endswith(('.pdf', '.png', '.jpg', '.jpeg', '.txt')):
         raise HTTPException(status_code=400, detail="Invalid file type")

    # Save file
    file_id = str(uuid.uuid4())
    extension = os.path.splitext(file.filename)[1]
    file_path = f"{UPLOAD_DIR}/{file_id}{extension}"
    
    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    # Create DB entry
    new_report = models.Report(
        title=file.filename,
        file_path=file_path, 
        file_type=extension,
        user_id=current_user.id,
        status="processing",
        language=language
    )
    db.add(new_report)
    await db.commit()
    await db.refresh(new_report)

    # Trigger background task
    # We need to pass a session factory to the background task because the current session will be closed
    from ..database import AsyncSessionLocal
    background_tasks.add_task(process_report_task, new_report.id, AsyncSessionLocal)

    return new_report

@router.get("/history", response_model=List[schemas.ReportResponse])
async def get_history(
    current_user: models.User = Depends(auth.get_current_user),
    db: AsyncSession = Depends(database.get_db)
):
    result = await db.execute(select(models.Report).where(models.Report.user_id == current_user.id).order_by(models.Report.created_at.desc()))
    return result.scalars().all()

@router.get("/{id}", response_model=schemas.ReportResponse)
async def get_report(
    id: int,
    current_user: models.User = Depends(auth.get_current_user),
    db: AsyncSession = Depends(database.get_db)
):
    result = await db.execute(select(models.Report).where(models.Report.id == id, models.Report.user_id == current_user.id))
    report = result.scalars().first()
    if not report:
        raise HTTPException(status_code=404, detail="Report not found")
    return report

@router.post("/ask")
async def ask_question(
    question_data: schemas.AskQuestion,
    current_user: models.User = Depends(auth.get_current_user),
    db: AsyncSession = Depends(database.get_db)
):
    result = await db.execute(select(models.Report).where(models.Report.id == question_data.report_id, models.Report.user_id == current_user.id))
    report = result.scalars().first()
    if not report:
        raise HTTPException(status_code=404, detail="Report not found")
    
    if not report.simplified_text:
         raise HTTPException(status_code=400, detail="Report process not finished yet")

    answer = await ai_service.answer_question(report.simplified_text, question_data.question)
    return {"answer": answer}
