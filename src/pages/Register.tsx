import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "../components/ui/card";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { auth } from "../lib/api";

export default function Register() {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [fullName, setFullName] = useState("");

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        if (password !== confirmPassword) {
            setError("Passwords do not match");
            setLoading(false);
            return;
        }

        try {
            const data = await auth.register(email, password, fullName);
            localStorage.setItem('token', data.access_token);
            navigate('/dashboard');
        } catch (err: any) {
            setError(err.response?.data?.detail || "Registration failed. Please try again.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="flex items-center justify-center min-h-[80vh]">
            <Card className="w-full max-w-md border-0 shadow-2xl bg-white/80 backdrop-blur-xl">
                <CardHeader className="space-y-1 text-center pb-8">
                    <CardTitle className="text-4xl font-bold text-medical-primary mb-2">Create Account</CardTitle>
                    <CardDescription className="text-lg">Start understanding your health today</CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleRegister} className="space-y-6">
                        {error && <div className="p-3 bg-red-100 border border-red-200 text-red-600 rounded-lg text-sm">{error}</div>}
                        <div className="space-y-2">
                            <Input
                                placeholder="Full Name"
                                type="text"
                                required
                                className="h-14 text-lg bg-white border-slate-200 focus:border-medical-primary"
                                value={fullName}
                                onChange={(e) => setFullName(e.target.value)}
                            />
                        </div>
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
                            <Input
                                placeholder="Password"
                                type="password"
                                required
                                className="h-14 text-lg bg-white border-slate-200 focus:border-medical-primary"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>
                        <div className="space-y-2">
                            <Input
                                placeholder="Confirm Password"
                                type="password"
                                required
                                className="h-14 text-lg bg-white border-slate-200 focus:border-medical-primary"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                            />
                        </div>
                        <Button type="submit" size="lg" className="w-full text-lg h-14 rounded-xl" disabled={loading}>
                            {loading ? "Creating Account..." : "Sign Up free"}
                        </Button>
                    </form>
                </CardContent>
                <CardFooter className="justify-center pb-8">
                    <p className="text-base text-slate-600">Already have an account? <Link to="/login" className="text-medical-primary font-bold hover:underline">Log in</Link></p>
                </CardFooter>
            </Card>
        </div>
    )
}
