import { useEffect, useState } from "react";
import { Card, CardContent } from "../components/ui/card";
import { FileText, Calendar, ChevronRight } from "lucide-react";
import { reports, type Report } from "../lib/api";

export default function History() {
    const [history, setHistory] = useState<Report[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchHistory = async () => {
            try {
                const data = await reports.getHistory();
                setHistory(data);
            } catch (error) {
                console.error("Failed to load history", error);
            } finally {
                setLoading(false);
            }
        }
        fetchHistory();
    }, []);

    if (loading) {
        return <div className="p-8 text-center text-slate-500">Loading history...</div>
    }

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            <h1 className="text-3xl font-bold text-slate-800">History</h1>
            {history.length === 0 ? (
                <div className="text-center p-12 bg-slate-50 rounded-2xl border border-dashed border-slate-300">
                    <p className="text-slate-500">No reports found. Upload your first report!</p>
                </div>
            ) : (
                <div className="space-y-4">
                    {history.map((item) => (
                        <Card key={item.id} className="hover:shadow-lg transition-all cursor-pointer border-slate-200 group">
                            <CardContent className="flex items-center p-6">
                                <div className="h-14 w-14 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-500 mr-5 group-hover:bg-medical-primary group-hover:text-white transition-colors">
                                    <FileText className="w-7 h-7" />
                                </div>
                                <div className="flex-1">
                                    <h3 className="text-xl font-bold text-slate-800 group-hover:text-medical-primary transition-colors">{item.title}</h3>
                                    <div className="flex items-center text-slate-500 text-sm mt-1">
                                        <Calendar className="w-4 h-4 mr-1" /> {new Date(item.created_at).toLocaleDateString()}
                                    </div>
                                </div>
                                <div className="text-right flex items-center gap-4">
                                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide ${item.status === 'completed' ? 'bg-green-100 text-green-700' :
                                        item.status === 'failed' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'
                                        }`}>
                                        {item.status}
                                    </span>
                                    <ChevronRight className="text-slate-300 group-hover:translate-x-1 transition-transform" />
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    )
}
