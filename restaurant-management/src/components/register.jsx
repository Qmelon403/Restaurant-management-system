import Ferrofluid from "../assets/Ferrofluid";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "./authstate";


function Register() {

    const navigate = useNavigate();
    const { signIn } = useAuth();
    const [Email, setEmail] = useState("");
    const [password, setpassword] = useState("");
    const [confirmpassword, setconfirm] = useState("");
    const [error, setError] = useState("");
    const inputClass =
        "w-full rounded-lg border border-white/10 bg-slate-900/80 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none focus:border-emerald-400/60 focus:ring-1 focus:ring-emerald-400/40";

    const handlesubmit = async (e) => {
        e.preventDefault();

        if (password !== confirmpassword) {
            setError("Passwords do not match.");
            return;
        }

        setError("");

        try {
            const response = await fetch("http://localhost:5000/api/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email: Email, password })
            });
            const data = await response.json();

            if (!response.ok || !data.success || !data.token) {
                setError(data.message || "Unable to register.");
                return;
            }

            signIn(data.token, data.user);
            navigate("/employee");
        } catch (requestError) {
            console.error("Registration request failed:", requestError);
            setError("Unable to reach the server. Please try again.");
        }
    };

    return (
        <div className="relative min-h-screen isolate">
            <div className="absolute inset-0 -z-10 bg-slate-950">
                <Ferrofluid
                    colors={["#8c820d", "#5d38d7", "#457a96"]}
                    speed={0.6}
                    scale={1.8}
                    turbulence={0.9}
                    fluidity={0.11}
                    rimWidth={0.22}
                    sharpness={2.5}
                    shimmer={1.5}
                    glow={2.4}
                    flowDirection="left"
                    opacity={1}
                    mouseInteraction
                    mouseStrength={1}
                    mouseRadius={0.35}
                />
            </div>

            <section className="relative z-10 flex min-h-screen items-center justify-center px-6 py-10">
                <div className="w-full max-w-md rounded-2xl border border-white/10 bg-slate-900/70 p-8 text-white backdrop-blur-md">
                    <form onSubmit={handlesubmit}>
                        <h1 className="text-3xl font-bold">Create employee account</h1>
                        <p className="mt-2 text-sm text-slate-400">
                            Register to place and manage restaurant orders.
                        </p>

                        <div className="mt-8 space-y-5">
                            <div>
                                <label className="mb-1.5 block text-sm text-slate-300" htmlFor="register-email">
                                    Email
                                </label>
                                <input
                                    id="register-email"
                                    className={inputClass}
                                    type="email"
                                    value={Email}
                                    onChange={(event) => setEmail(event.target.value)}
                                    placeholder="Email"
                                    autoComplete="email"
                                    required
                                />
                            </div>
                            <div>
                                <label className="mb-1.5 block text-sm text-slate-300" htmlFor="register-password">
                                    Password
                                </label>
                                <input
                                    id="register-password"
                                    className={inputClass}
                                    type="password"
                                    value={password}
                                    onChange={(event) => setpassword(event.target.value)}
                                    placeholder="At least 8 characters"
                                    autoComplete="new-password"
                                    minLength={8}
                                    required
                                />
                            </div>
                            <div>
                                <label className="mb-1.5 block text-sm text-slate-300" htmlFor="confirm-password">
                                    Confirm password
                                </label>
                                <input
                                    id="confirm-password"
                                    className={inputClass}
                                    type="password"
                                    value={confirmpassword}
                                    onChange={(event) => setconfirm(event.target.value)}
                                    placeholder="Confirm password"
                                    autoComplete="new-password"
                                    minLength={8}
                                    required
                                />
                            </div>
                        </div>

                        {error && (
                            <p
                                role="alert"
                                className="mt-5 rounded-lg border border-rose-400/30 bg-rose-400/10 px-3 py-2 text-center text-sm text-rose-300"
                            >
                                {error}
                            </p>
                        )}

                        <div className="mt-8 flex gap-3">
                            <button
                                className="flex-1 rounded-lg border border-emerald-400/60 py-2.5 text-sm font-medium text-emerald-400 transition hover:bg-emerald-400/10"
                                type="button"
                                onClick={() => navigate("/")}
                            >
                                Back
                            </button>
                            <button
                                className="flex-1 rounded-lg bg-emerald-400 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-emerald-300"
                                type="submit"
                            >
                                Register
                            </button>
                        </div>
                    </form>
                </div>
            </section>
        </div>
    );
}
export default Register;