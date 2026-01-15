import { Button } from "../components/ui/button";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Upload, ShieldCheck, Zap } from "lucide-react";

export default function Landing() {
    return (
        <div className="flex flex-col min-h-screen">
            {/* Hero Section */}
            <section className="flex-1 flex flex-col items-center justify-center text-center px-4 pt-32 pb-20 overflow-hidden relative">
                <div className="absolute top-0 left-0 w-full h-full -z-10 overflow-hidden">
                    <div className="absolute -top-[20%] -right-[10%] w-[60%] h-[60%] rounded-full bg-medical-secondary/20 blur-3xl animate-pulse"></div>
                    <div className="absolute top-[40%] -left-[10%] w-[40%] h-[40%] rounded-full bg-medical-primary/20 blur-3xl animate-pulse delay-1000"></div>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="max-w-4xl mx-auto space-y-8"
                >
                    <span className="inline-block py-1 px-3 rounded-full bg-medical-primary/10 text-medical-primary font-semibold text-sm tracking-wide border border-medical-primary/20">
                        AI-Powered Health Clarity
                    </span>
                    <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-slate-900 leading-tight">
                        Medical Reports, <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-medical-primary to-medical-secondary">
                            Simplified for You.
                        </span>
                    </h1>
                    <p className="text-xl md:text-2xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
                        Upload your complex medical reports and get a simple, easy-to-understand summary in seconds. No more confusing medical jargon.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
                        <Link to="/register">
                            <Button size="lg" className="text-xl px-10 py-8 shadow-xl hover:scale-105 transition-transform bg-medical-primary hover:bg-medical-primary/90 text-white rounded-2xl">
                                Get Started Free <ArrowRight className="ml-2 w-6 h-6" />
                            </Button>
                        </Link>
                        <Link to="/login">
                            <Button variant="outline" size="lg" className="text-xl px-10 py-8 border-2 border-slate-200 hover:border-medical-primary hover:text-medical-primary bg-white/50 backdrop-blur-sm rounded-2xl">
                                Log In
                            </Button>
                        </Link>
                    </div>
                </motion.div>

                {/* Demo Illustration */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.8 }}
                    className="mt-20 w-full max-w-5xl mx-auto relative hidden md:block"
                >
                    <div className="bg-white/40 backdrop-blur-xl border border-white/50 p-4 rounded-3xl shadow-2xl glass-card relative z-10">
                        <div className="grid grid-cols-2 gap-8 p-8 bg-white/50 rounded-2xl border border-slate-100">
                            <div className="space-y-4 opacity-50 blur-[1px]">
                                <div className="h-4 bg-slate-200 rounded w-3/4"></div>
                                <div className="h-4 bg-slate-200 rounded w-full"></div>
                                <div className="h-4 bg-slate-200 rounded w-5/6"></div>
                                <div className="h-32 bg-slate-100 rounded-xl w-full flex items-center justify-center text-slate-400">
                                    Complex PDF Report
                                </div>
                                <div className="h-4 bg-slate-200 rounded w-full"></div>
                            </div>
                            <div className="space-y-6 relative">
                                <div className="absolute -left-12 top-1/2 -translate-y-1/2 w-8 h-8 bg-medical-primary text-white rounded-full flex items-center justify-center shadow-lg">
                                    <ArrowRight className="w-5 h-5" />
                                </div>
                                <div className="bg-white p-6 rounded-xl shadow-sm border border-medical-primary/20">
                                    <h3 className="text-medical-primary font-bold text-lg mb-2">Simply Put:</h3>
                                    <p className="text-slate-700 text-lg leading-relaxed">
                                        Your blood sugar is slightly high. We recommend drinking more water and reducing sugar intake. Everything else looks great! <span role="img" aria-label="thumbs-up">👍</span>
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </section>

            {/* Features */}
            <section className="py-24 bg-white/50 backdrop-blur-lg">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="p-8 rounded-3xl bg-white border border-slate-100 shadow-lg hover:shadow-xl transition-shadow">
                            <div className="w-14 h-14 bg-medical-primary/10 text-medical-primary rounded-2xl flex items-center justify-center mb-6">
                                <Upload className="w-8 h-8" />
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-slate-800">Easy Upload</h3>
                            <p className="text-slate-600">Take a photo or upload a PDF. We support handwritten notes too!</p>
                        </div>
                        <div className="p-8 rounded-3xl bg-white border border-slate-100 shadow-lg hover:shadow-xl transition-shadow">
                            <div className="w-14 h-14 bg-medical-secondary/10 text-medical-secondary rounded-2xl flex items-center justify-center mb-6">
                                <Zap className="w-8 h-8" />
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-slate-800">Instant Clarity</h3>
                            <p className="text-slate-600">Get results in seconds. Available in English, Tamil, and Hindi.</p>
                        </div>
                        <div className="p-8 rounded-3xl bg-white border border-slate-100 shadow-lg hover:shadow-xl transition-shadow">
                            <div className="w-14 h-14 bg-purple-100 text-purple-600 rounded-2xl flex items-center justify-center mb-6">
                                <ShieldCheck className="w-8 h-8" />
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-slate-800">Private & Secure</h3>
                            <p className="text-slate-600">Your data is encrypted and safe. We never share your personal history.</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
