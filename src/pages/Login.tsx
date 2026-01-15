import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "../components/ui/card";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { auth } from "../lib/api";

export default function Login() {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError("");
        try {
            const data = await auth.login(email, password);
            localStorage.setItem('token', data.access_token);
            navigate('/dashboard');
        } catch (err: any) {
            setError(err.response?.data?.detail || "Login failed. Please check your credentials.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="flex items-center justify-center min-h-[80vh]">
            <Card className="w-full max-w-md border-0 shadow-2xl bg-white/80 backdrop-blur-xl">
                <CardHeader className="space-y-1 text-center pb-8">
                    <CardTitle className="text-4xl font-bold text-medical-primary mb-2">Welcome Back</CardTitle>
                    <CardDescription className="text-lg">Enter your details to access your reports</CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleLogin} className="space-y-6">
                        {error && <div className="p-3 bg-red-100 border border-red-200 text-red-600 rounded-lg text-sm">{error}</div>}
                        <div className="space-y-2">
                            <Input
                                placeholder="name@example.com"
                                type="email"
                                required
                                className="h-14 text-lg bg-white border-slate-200 focus:border-medical-primary"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>
                        <div className="space-y-2">
                            <div className="flex items-center justify-between">
                                <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 sr-only">Password</label>
                            </div>
                            <Input
                                placeholder="Password"
                                type="password"
                                required
                                className="h-14 text-lg bg-white border-slate-200 focus:border-medical-primary"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                            <div className="text-right">
                                <Link to="/forgot-password" className="text-sm text-medical-primary hover:underline">Forgot password?</Link>
                            </div>
                        </div>
                        <Button type="submit" size="lg" className="w-full text-lg h-14 rounded-xl" disabled={loading}>
                            {loading ? "Signing in..." : "Sign In"}
                        </Button>
                    </form>

                    <div className="relative my-8">
                        <div className="absolute inset-0 flex items-center">
                            <span className="w-full border-t border-slate-200" />
                        </div>
                        <div className="relative flex justify-center text-xs uppercase">
                            <span className="bg-white/50 px-2 text-slate-500 rounded-lg">Or continue with</span>
                        </div>
                    </div>

                    <Button variant="outline" type="button" className="w-full h-14 text-base border-slate-200 hover:bg-slate-50 rounded-xl">
                        <svg className="mr-2 h-5 w-5" aria-hidden="true" focusable="false" data-icon="google" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 488 512"><path fill="currentColor" d="M488 261.8C488 403.3 391.1 504 248 504 110.8 504 0 393.2 0 256S110.8 8 248 8c66.8 0 123 24.5 166.3 64.9l-67.5 64.9C258.5 52.6 94.3 116.6 94.3 256c0 86.5 69.1 156.6 153.7 156.6 98.2 0 135-70.4 140.8-106.9H248v-85.3h236.1c2.3 12.7 3.9 24.9 3.9 41.4z"></path></svg>
                        Google
                    </Button>
                </CardContent>
                <CardFooter className="justify-center pb-8">
                    <p className="text-base text-slate-600">Don't have an account? <Link to="/register" className="text-medical-primary font-bold hover:underline">Sign up</Link></p>
                </CardFooter>
            </Card>
        </div>
    )
}
