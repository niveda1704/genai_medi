import os
import json
from openai import OpenAI
from dotenv import load_dotenv

load_dotenv()

class AIService:
    def __init__(self):
        self.api_key = os.getenv("OPENAI_API_KEY")
        self.client = None
        if self.api_key:
            self.client = OpenAI(api_key=self.api_key)
        else:
            print("Warning: OPENAI_API_KEY not found. AI features will be simulated.")

    async def simplify_report(self, text: str, language: str = "English") -> dict:
        """
        Uses OpenAI to simplify medical reports.
        Returns a dictionary with 'simplified_text' and 'anomalies' (JSON string).
        """
        if not self.client:
             return self._simulate_response(language)

        SYSTEM_PROMPT = f"""
        You are a friendly, calm, and patient-centered medical AI assistant. 
        Your goal is to simplify medical reports for patients, especially elderly users.
        
        Guidelines:
        1. **Simplify**: Convert complex medical jargon into plain {language}.
        2. **Explain**: Use brackets to explain terms, e.g., "Hypertension (high blood pressure)".
        3. **Tone**: Be reassuring, non-alarming, and empathetic.
        4. **Structure**:
           - **Summary**: A short 2-3 sentence overview at the top.
           - **Details**: Break down the report section by section.
           - **Anomalies**: Explicitly list abnormal values, why they matter, and a practical advice.
           - **Consult Doctor**: A clear note on when to see a doctor.
        5. **Safety**: NEVER diagnose. Always advise consulting a doctor. Do NOT replace professional advice.

        Output Format (JSON):
        {{
            "simplified_text": "The full simplified report text formatted in Markdown...",
            "anomalies": [
                {{
                    "parameter": "Name of test (e.g. Hemoglobin)",
                    "status": "High/Low/Normal",
                    "value": "The value from report",
                    "advice": "Simple lifestyle advice or 'Consult Doctor'"
                }}
            ]
        }}
        """

        try:
            response = self.client.chat.completions.create(
                model="gpt-4o",  # Or gpt-3.5-turbo if cost is a concern
                response_format={ "type": "json_object" },
                messages=[
                    {"role": "system", "content": SYSTEM_PROMPT},
                    {"role": "user", "content": f"Here is the medical report text:\n\n{text}\n\nPlease simplify this into {language}."}
                ]
            )
            
            content = response.choices[0].message.content
            result = json.loads(content)
            
            return {
                "simplified_text": result.get("simplified_text", "Could not simplify report."),
                "anomalies": json.dumps(result.get("anomalies", []))
            }

        except Exception as e:
            print(f"AI Service Error: {e}")
            return {
                "simplified_text": "We encountered an error processing your report with AI. Please try again later.",
                "anomalies": "[]"
            }

    async def answer_question(self, context: str, question: str) -> str:
        if not self.client:
             return "AI is offline. Please check API keys."

        try:
            response = self.client.chat.completions.create(
                model="gpt-3.5-turbo",
                messages=[
                    {"role": "system", "content": "You are a helpful medical assistant. Answer the patient's question based ONLY on the provided report context. Be concise, safe, and friendly. If the answer isn't in the report, say so."},
                    {"role": "user", "content": f"Context: {context}\n\nQuestion: {question}"}
                ]
            )
            return response.choices[0].message.content
        except Exception as e:
            return f"Error answering question: {str(e)}"

    def _simulate_response(self, language):
        # Mock translations
        summaries = {
            "English": "Your health results are generally good, but your Vitamin D levels are low. Everything else like your Blood Pressure and Hemoglobin is within the normal range.",
            "Tamil": "உங்கள் உடல்நல முடிவுகள் பொதுவாக நன்றாக உள்ளன, ஆனால் உங்கள் வைட்டமின் D அளவு குறைவாக உள்ளது. ரத்த அழுத்தம் மற்றும் ஹீமோகுளோபின் போன்ற மற்ற அனைத்தும் இயல்பான வரம்பிற்குள் உள்ளன.",
            "Hindi": "आपकी स्वास्थ्य रिपोर्ट सामान्य रूप से ठीक है, लेकिन आपका विटामिन डी का स्तर कम है। रक्तचाप और हीमोग्लोबिन जैसी बाकी सभी चीजें सामान्य सीमा के भीतर हैं।"
        }
        
        advices = {
            "English": "Take Vitamin D supplements and get more morning sunlight.",
            "Tamil": "வைட்டமின் D மாத்திரைகளை எடுத்துக் கொள்ளுங்கள் மற்றும் காலை வெயிலில் அதிக நேரம் செலவிடுங்கள்.",
            "Hindi": "विटामिन डी की खुराक लें और सुबह की धूप में अधिक समय बिताएं।"
        }

        # Fallback to English if language not found
        lang_summary = summaries.get(language, summaries["English"])
        lang_advice = advices.get(language, advices["English"])

        simplified = f"**Simulation Mode ({language})**: \n\n" \
                     f"**Summary**: {lang_summary}\n\n" \
                     f"**Detailed Breakdown**:\n" \
                     f"- **Hemoglobin**: 14.2 g/dL (Normal). This carries oxygen in your body. It is healthy.\n" \
                     f"- **Blood Pressure**: 120/80 (Perfect). Your heart health is good.\n" \
                     f"- **Vitamin D**: 15 ng/mL (Low). This helps with bone strength.\n"

        anomalies = [
            {
                "parameter": "Vitamin D", 
                "status": "Low", 
                "value": "15 ng/mL", 
                "advice": lang_advice
            }
        ]
        
        return {
            "simplified_text": simplified,
            "anomalies": json.dumps(anomalies)
        }

ai_service = AIService()
