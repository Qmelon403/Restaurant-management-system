import { Link, useNavigate } from "react-router-dom"
import Ferrofluid from "../assets/Ferrofluid"
import { useState } from "react";
import { useAuth } from "./authstate";

function Login() {
    const navigate = useNavigate();
    const { signIn } = useAuth();
    const [status, setstatus] = useState();
    const [Email, setEmail] = useState("");
    const [password, setpassword] = useState("");
    const [error, seterror] = useState("");
    const handlesubmit = async (e) => {
        e.preventDefault();
        if (!status) {
            seterror("Choose an account type to continue.");
            return;
        }

        try {
            const response = await fetch("http://localhost:5000/api/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    email: Email,
                    password,
                    status
                })
            });
            const data = await response.json();

            if (!response.ok || !data.success || !data.token) {
                seterror(data.message || "Unable to log in.");
                return;
            }

            signIn(data.token, data.user);
            navigate(data.user.status === "Employee" ? "/employee" : "/Dashboard");
        } catch (requestError) {
            console.error("Login request failed:", requestError);
            seterror("Unable to reach the server. Please try again.");
        }
    };

    const inputClass =
        "w-full rounded-lg border border-white/10 bg-slate-900/80 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none focus:border-emerald-400/60 focus:ring-1 focus:ring-emerald-400/40";
    const roleClass = (r) =>
        `flex-1 cursor-pointer rounded-lg border py-2.5 text-center text-sm font-medium transition ${status === r
            ? "border-emerald-400/60 bg-emerald-400/10 text-emerald-400"
            : "border-white/10 bg-slate-900/80 text-slate-300 hover:border-white/30"
        }`;

    return (

        <div className="relative min-h-screen isolate ">
            {/* background layer, pinned behind everything */}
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

            <section className="relative z-10 flex min-h-screen items-center justify-center px-6">
                <div className="w-full max-w-md rounded-2xl border border-white/10 bg-slate-900/70 p-8 text-white backdrop-blur-md">
                    <form onSubmit={handlesubmit}>
                        <h1 className="text-3xl font-bold">Login</h1>
                        <p className="mt-2 text-sm text-slate-400">Log in to manage your restaurant.</p>

                        <div className="mt-8 space-y-5">
                            <div>
                                <label className="mb-1.5 block text-sm text-slate-300" htmlFor="email">Email</label>
                                <input id="email" className={inputClass} type="email" value={Email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" required />
                            </div>
                            <div>
                                <label className="mb-1.5 block text-sm text-slate-300" htmlFor="password">Password</label>
                                <input id="password" className={inputClass} type="password" placeholder="Password" value={password} onChange={(e) => setpassword(e.target.value)} required />
                            </div>

                            <div>
                                <span className="mb-1.5 block text-sm text-slate-300">Log in as</span>
                                <div className="flex gap-3">
                                    <div onClick={() => setstatus("Employee")} className={roleClass("Employee")}>Employee</div>
                                    <div onClick={() => setstatus("Admin")} className={roleClass("Admin")}>Admin</div>
                                </div>
                            </div>
                        </div>

                        {status === "Employee" && (
                            <p className="mt-5 text-center text-sm text-slate-400">
                                Don't have an account?{" "}
                                <Link to={"/register"} className="text-emerald-400 transition hover:text-emerald-300">Register</Link>
                            </p>
                        )}

                        {error && (
                            <p className="mt-5 rounded-lg border border-rose-400/30 bg-rose-400/10 px-3 py-2 text-center text-sm text-rose-300">
                                {error}
                            </p>
                        )}

                        <div className="mt-8 flex gap-3">
                            <button className="flex-1 rounded-lg border border-emerald-400/60 py-2.5 text-sm font-medium text-emerald-400 transition hover:bg-emerald-400/10" type="button" onClick={() => navigate("/")}>Back</button>
                            <button className="flex-1 rounded-lg bg-emerald-400 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-emerald-300" type="submit">Login</button>
                        </div>
                    </form>
                </div>
            </section>
        </div>
    )
}
export default Login
