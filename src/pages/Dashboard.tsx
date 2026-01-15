import { useState } from "react";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { Upload, FileText, CircleCheck, Volume2, Download, RefreshCw, ChevronRight, Zap } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { reports, type Report } from "../lib/api";

export default function Dashboard() {
    const [step, setStep] = useState<'upload' | 'processing' | 'result'>('upload');
    const [file, setFile] = useState<File | null>(null);
    const [language, setLanguage] = useState('English');
    const languages = ['English', 'Tamil', 'Hindi'];
    const [currentReport, setCurrentReport] = useState<Report | null>(null);
    const [anomalies, setAnomalies] = useState<any[]>([]);

    const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const selectedFile = e.target.files[0];
            setFile(selectedFile);
            setStep('processing');

            try {
                const report = await reports.upload(selectedFile, language);
                setCurrentReport(report);
                pollReportStatus(report.id);
            } catch (error) {
                console.error("Upload failed", error);
                setStep('upload'); // Go back on fail
            }
        }
    };

    const pollReportStatus = (id: number) => {
        const interval = setInterval(async () => {
            try {
                const report = await reports.getById(id);
                if (report.status === 'completed') {
                    setCurrentReport(report);
                    if (report.anomalies) {
                        try {
                            setAnomalies(JSON.parse(report.anomalies));
                        } catch (e) {
                            console.error("Failed to parse anomalies", e);
                        }
                    }
                    setStep('result');
                    clearInterval(interval);
                } else if (report.status === 'failed') {
                    alert("Report processing failed.");
                    setStep('upload');
                    clearInterval(interval);
                }
            } catch (error) {
                console.error("Polling error", error);
                clearInterval(interval);
            }
        }, 2000);
    }

    const reset = () => {
        setStep('upload');
        setFile(null);
        setCurrentReport(null);
        setAnomalies([]);
    }

    const cycleLanguage = () => {
        const idx = languages.indexOf(language);
        setLanguage(languages[(idx + 1) % languages.length]);
    }

    return (
        <div className="max-w-7xl mx-auto space-y-8">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-slate-800">New Report Analysis</h1>
                    <p className="text-slate-500">Upload your medical report below</p>
                </div>

                {step === 'result' && (
                    <div className="flex gap-2">
                        <Button variant="outline" onClick={reset} className="rounded-xl border-slate-300">
                            <RefreshCw className="mr-2 h-4 w-4" /> Analyze Another
                        </Button>
                        <Button className="rounded-xl shadow-lg shadow-medical-primary/20">
                            <Download className="mr-2 h-4 w-4" /> Save Summary
                        </Button>
                    </div>
                )}
            </div>

            <AnimatePresence mode="wait">
                {step === 'upload' && (
                    <motion.div
                        key="upload"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.3 }}
                    >
                        <Card className="border-2 border-dashed border-slate-300 bg-white/50 hover:bg-white/80 transition-colors cursor-pointer group relative overflow-hidden h-[400px]">
                            <input
                                type="file"
                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                                onChange={handleUpload}
                                accept=".pdf,.jpg,.png,.jpeg"
                            />
                            <CardContent className="flex flex-col items-center justify-center h-full text-center space-y-6">
                                <div className="p-8 bg-medical-primary/10 rounded-full group-hover:scale-110 transition-transform duration-300 shadow-inner">
                                    <Upload className="w-16 h-16 text-medical-primary" />
                                </div>
                                <div className="space-y-2">
                                    <h3 className="text-3xl font-bold text-slate-700">Drag & drop your report here</h3>
                                    <p className="text-lg text-slate-500">or click to browse from your device</p>
                                </div>
                                <div className="flex gap-3 pt-4">
                                    <span className="px-4 py-2 bg-slate-100 rounded-lg text-sm font-semibold text-slate-500 uppercase tracking-wide">PDF</span>
                                    <span className="px-4 py-2 bg-slate-100 rounded-lg text-sm font-semibold text-slate-500 uppercase tracking-wide">JPG</span>
                                    <span className="px-4 py-2 bg-slate-100 rounded-lg text-sm font-semibold text-slate-500 uppercase tracking-wide">PNG</span>
                                </div>
                            </CardContent>
                        </Card>

                        <div className="grid md:grid-cols-3 gap-6 mt-8">
                            {/* Language Selection Card */}
                            <Card onClick={cycleLanguage} className="cursor-pointer hover:border-medical-primary hover:shadow-md transition-all">
                                <CardContent className="flex items-center gap-4 p-6">
                                    <div className="p-4 bg-blue-100 text-blue-600 rounded-xl">
                                        <div className="text-xl font-bold">A文</div>
                                    </div>
                                    <div>
                                        <p className="text-sm text-slate-500">Output Language</p>
                                        <h3 className="text-xl font-bold text-slate-800">{language}</h3>
                                    </div>
                                    <ChevronRight className="ml-auto text-slate-300" />
                                </CardContent>
                            </Card>

                            <Card className="hover:border-medical-primary hover:shadow-md transition-all">
                                <CardContent className="flex items-center gap-4 p-6">
                                    <div className="p-4 bg-purple-100 text-purple-600 rounded-xl">
                                        <Zap className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-slate-500">Mode</p>
                                        <h3 className="text-xl font-bold text-slate-800">Explain like I'm 10</h3>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </motion.div>
                )}

                {step === 'processing' && (
                    <motion.div
                        key="processing"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex flex-col items-center justify-center py-32 space-y-8"
                    >
                        <div className="relative">
                            <div className="w-32 h-32 border-8 border-slate-100 border-t-medical-primary rounded-full animate-spin"></div>
                            <div className="absolute inset-0 flex items-center justify-center">
                                <FileText className="w-10 h-10 text-slate-400" />
                            </div>
                        </div>
                        <div className="text-center space-y-3">
                            <h3 className="text-3xl font-bold text-slate-800">Analyzing Report...</h3>
                            <p className="text-lg text-slate-500">Extracting medical terms and simplifying details for you</p>
                            <div className="flex items-center justify-center gap-2 text-sm text-slate-400 pt-4">
                                <span className="animate-pulse">Reading vitals...</span>
                                <span className="animate-pulse delay-700">Checking anomalies...</span>
                            </div>
                        </div>
                    </motion.div>
                )}

                {step === 'result' && currentReport && (
                    <motion.div
                        key="result"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="grid lg:grid-cols-2 gap-8"
                    >
                        {/* Result Section */}
                        <Card className="border-medical-primary/20 shadow-xl shadow-medical-primary/5 overflow-hidden">
                            <div className="p-6 border-b border-slate-100 bg-gradient-to-r from-medical-primary/10 to-transparent flex justify-between items-center">
                                <div className="flex items-center gap-4">
                                    <div className="p-2 bg-white rounded-xl shadow-sm text-medical-primary">
                                        <Zap className="w-6 h-6" />
                                    </div>
                                    <h2 className="font-bold text-xl text-slate-800">Simplified Summary</h2>
                                </div>
                                <Button variant="ghost" size="icon" className="rounded-full hover:bg-white/50">
                                    <Volume2 className="w-6 h-6 text-slate-600" />
                                </Button>
                            </div>
                            <CardContent className="p-8 space-y-8">
                                <div className="bg-green-50 p-6 rounded-2xl border border-green-100 flex gap-4 items-start shadow-sm">
                                    <CircleCheck className="w-8 h-8 text-green-500 shrink-0 mt-1" />
                                    <div>
                                        <h3 className="font-bold text-xl text-green-800 mb-1">Overall Status: Good</h3>
                                        <p className="text-green-700 text-base">Your vital signs are largely within the normal range. Good job!</p>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <h3 className="font-bold text-lg text-slate-800 border-b border-slate-100 pb-2">Key Findings</h3>
                                    <p className="text-slate-600 leading-relaxed text-lg">
                                        {/* Only show first part of simplified text or anomalies if parsed */}
                                        {currentReport.simplified_text}
                                    </p>

                                    {anomalies.length > 0 && (
                                        <div className="space-y-2 mt-4">
                                            {anomalies.map((anomaly: any, idx) => (
                                                <div key={idx} className="p-4 bg-red-50 rounded-xl border border-red-100 text-red-800 text-lg leading-relaxed">
                                                    <strong>{anomaly.parameter}:</strong> {anomaly.advice} ({anomaly.value})
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>

                                <div className="pt-4">
                                    <h3 className="font-bold text-lg text-slate-800 mb-4">Recommended Actions</h3>
                                    <ul className="space-y-4">
                                        <li className="flex items-center gap-3 text-slate-700 bg-slate-50 p-3 rounded-xl">
                                            <div className="w-8 h-8 rounded-full bg-medical-primary/20 text-medical-primary flex items-center justify-center font-bold">1</div>
                                            <span className="text-lg">Take Vitamin D supplements as prescribed.</span>
                                        </li>
                                        <li className="flex items-center gap-3 text-slate-700 bg-slate-50 p-3 rounded-xl">
                                            <div className="w-8 h-8 rounded-full bg-medical-primary/20 text-medical-primary flex items-center justify-center font-bold">2</div>
                                            <span className="text-lg">Walk for 30 mins daily in morning sunlight.</span>
                                        </li>
                                    </ul>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Original File Preview (Simulated) */}
                        <Card className="bg-slate-50 border-slate-200 h-full flex flex-col">
                            <div className="p-4 border-b border-slate-200 flex justify-between items-center bg-white/50">
                                <h3 className="font-semibold text-slate-700">Original Report</h3>
                                <span className="text-xs font-mono bg-slate-200 px-2 py-1 rounded text-slate-600">{file?.name || "report.pdf"}</span>
                            </div>
                            <CardContent className="p-8 flex-1 overflow-hidden relative min-h-[500px]">
                                <div className="w-full h-full bg-white shadow-sm border border-slate-200 rounded-xl p-8 space-y-4 overflow-y-auto max-h-[600px] whitespace-pre-wrap text-sm font-mono text-slate-600">
                                    {currentReport.original_text || "Loading original text..."}
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}
