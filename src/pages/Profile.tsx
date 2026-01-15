import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Settings, Moon, Languages } from "lucide-react";

export default function Profile() {
    return (
        <div className="max-w-2xl mx-auto space-y-8">
            <h1 className="text-3xl font-bold text-slate-800">My Profile</h1>

            <div className="flex items-center space-x-6 mb-8 p-6 bg-white/50 backdrop-blur rounded-3xl border border-white shadow-lg">
                <div className="h-24 w-24 rounded-full bg-gradient-to-tr from-medical-primary to-medical-secondary text-white flex items-center justify-center text-4xl font-bold shadow-xl border-4 border-white">
                    JD
                </div>
                <div>
                    <h2 className="text-2xl font-bold text-slate-800">John Doe</h2>
                    <p className="text-slate-500 text-lg">john.doe@example.com</p>
                    <div className="flex gap-2 mt-2">
                        <span className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded text-xs font-bold">PREMIUM MEMBER</span>
                    </div>
                </div>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-xl"><Settings className="w-5 h-5" /> Preferences</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors">
                        <div className="flex items-center gap-4">
                            <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
                                <Languages className="w-5 h-5" />
                            </div>
                            <span className="font-bold text-slate-700">Language</span>
                        </div>
                        <select className="bg-white border-none shadow-sm text-sm rounded-lg p-2 focus:ring-2 focus:ring-medical-primary outline-none">
                            <option>English</option>
                            <option>Tamil</option>
                            <option>Hindi</option>
                        </select>
                    </div>

                    <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors">
                        <div className="flex items-center gap-4">
                            <div className="p-2 bg-slate-200 text-slate-700 rounded-lg">
                                <Moon className="w-5 h-5" />
                            </div>
                            <span className="font-bold text-slate-700">Dark Mode</span>
                        </div>
                        <Button variant="outline" size="sm" className="rounded-lg">Toggle</Button>
                    </div>

                    <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors">
                        <div className="flex items-center gap-4">
                            <div className="p-2 bg-purple-100 text-purple-600 rounded-lg flex items-center justify-center w-9 h-9">
                                <span className="text-lg font-serif font-bold">T</span>
                            </div>
                            <span className="font-bold text-slate-700">Text Size</span>
                        </div>
                        <div className="flex gap-2 bg-white p-1 rounded-lg border border-slate-200">
                            <Button variant="ghost" size="sm" className="text-xs h-8 w-8 hover:bg-slate-100">A</Button>
                            <Button variant="ghost" size="sm" className="text-base font-bold h-8 w-8 bg-slate-100">A+</Button>
                        </div>
                    </div>
                </CardContent>
            </Card>

            <div className="flex justify-center">
                <Button variant="destructive" className="w-full sm:w-auto px-8 rounded-xl bg-red-50 text-red-600 hover:bg-red-100 border-none shadow-none">
                    Log Out
                </Button>
            </div>
        </div>
    )
}
