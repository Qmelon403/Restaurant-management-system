import { useState } from "react";
import Ferrofluid from "../assets/Ferrofluid"; // keep your existing import path

const card =
    "rounded-2xl border border-white/10 bg-slate-900/70 backdrop-blur-md p-6";
const label = "block text-sm text-slate-300 mb-1.5";
const input =
    "w-full rounded-lg border border-white/10 bg-slate-900/80 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none focus:border-emerald-400/60 focus:ring-1 focus:ring-emerald-400/40";

const ROLES = ["Manager", "Chef", "Cashier", "Waiter", "Kitchen Staff"];

const initials = (name) =>
    name
        .split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map((n) => n[0].toUpperCase())
        .join("");

export default function Account() {
    // Placeholder "logged in" user — replace with real data later
    const user = {
        name: "Yeshan Perera",
        email: "yeshan@protoniclabs.com",
        role: "Owner",
        restaurant: "Spice Garden Restaurant",
        phone: "+94 77 123 4567",
        joined: "Sep 2026",
    };

    const [employees, setEmployees] = useState([
        { id: 1, name: "Nimal Silva", email: "nimal@spicegarden.lk", role: "Chef", phone: "+94 71 555 0101" },
        { id: 2, name: "Kavindi Fernando", email: "kavindi@spicegarden.lk", role: "Cashier", phone: "+94 76 555 0102" },
    ]);
    const [form, setForm] = useState({ name: "", email: "", phone: "", role: "Waiter" });

    const setField = (k) => (e) => setForm({ ...form, [k]: e.target.value });

    const addEmployee = (e) => {
        e.preventDefault();
        if (!form.name.trim() || !form.email.trim()) return;
        setEmployees([...employees, { id: Date.now(), ...form }]);
        setForm({ name: "", email: "", phone: "", role: "Waiter" });
    };

    const removeEmployee = (id) =>
        setEmployees(employees.filter((emp) => emp.id !== id));

    return (
        <>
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

                <main className="relative z-10">
                    <div className="mx-auto max-w-5xl px-6 py-10">
                        {/* Header */}
                        <p className="text-sm text-slate-400">
                            Account / <span className="text-emerald-400">Profile</span>
                        </p>
                        <h1 className="mt-2 text-4xl font-bold text-white">Account</h1>
                        <p className="mt-2 text-sm text-slate-400">
                            Your profile and the people who work with you.
                        </p>

                        <div className="mt-8 grid gap-6 lg:grid-cols-3">
                            {/* Left: current user */}
                            <section className={`${card} lg:col-span-1 h-fit`}>
                                <div className="flex flex-col items-center text-center">
                                    <div className="flex h-20 w-20 items-center justify-center rounded-full bg-emerald-400/15 text-2xl font-bold text-emerald-400 ring-1 ring-emerald-400/40">
                                        {initials(user.name)}
                                    </div>
                                    <h2 className="mt-4 text-lg font-semibold text-white">{user.name}</h2>
                                    <span className="mt-1 rounded-full bg-emerald-400/10 px-3 py-0.5 text-xs font-medium text-emerald-400">
                                        {user.role}
                                    </span>
                                </div>

                                <dl className="mt-6 space-y-4 border-t border-white/10 pt-6 text-sm">
                                    {[
                                        ["Email", user.email],
                                        ["Phone", user.phone],
                                        ["Restaurant", user.restaurant],
                                        ["Member since", user.joined],
                                    ].map(([k, v]) => (
                                        <div key={k}>
                                            <dt className="text-xs uppercase tracking-wide text-slate-500">{k}</dt>
                                            <dd className="mt-0.5 text-slate-200">{v}</dd>
                                        </div>
                                    ))}
                                </dl>

                                <button
                                    type="button"
                                    className="mt-6 w-full rounded-lg border border-emerald-400/60 py-2.5 text-sm font-medium text-emerald-400 transition hover:bg-emerald-400/10"
                                >
                                    Edit profile
                                </button>
                            </section>

                            {/* Right: employees */}
                            <div className="space-y-6 lg:col-span-2">
                                <section className={card}>
                                    <h2 className="text-base font-semibold text-white">Add employee</h2>
                                    <form onSubmit={addEmployee} className="mt-5 grid gap-4 sm:grid-cols-2">
                                        <div>
                                            <label className={label}>Full name</label>
                                            <input className={input} placeholder="Full name" value={form.name} onChange={setField("name")} />
                                        </div>
                                        <div>
                                            <label className={label}>Email</label>
                                            <input type="email" className={input} placeholder="name@example.com" value={form.email} onChange={setField("email")} />
                                        </div>
                                        <div>
                                            <label className={label}>Phone</label>
                                            <input className={input} placeholder="+94 7X XXX XXXX" value={form.phone} onChange={setField("phone")} />
                                        </div>
                                        <div>
                                            <label className={label}>Role</label>
                                            <select className={input} value={form.role} onChange={setField("role")}>
                                                {ROLES.map((r) => (
                                                    <option key={r} value={r}>{r}</option>
                                                ))}
                                            </select>
                                        </div>
                                        <button
                                            type="submit"
                                            className="sm:col-span-2 rounded-lg bg-emerald-400 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-emerald-300"
                                        >
                                            + Add employee
                                        </button>
                                    </form>
                                </section>

                                <section className={card}>
                                    <div className="flex items-center gap-2">
                                        <h2 className="text-base font-semibold text-white">Employees</h2>
                                        <span className="rounded-full bg-emerald-400/10 px-2 py-0.5 text-xs text-emerald-400">
                                            {employees.length}
                                        </span>
                                    </div>

                                    {employees.length === 0 ? (
                                        <div className="mt-5 rounded-xl border border-dashed border-white/10 py-8 text-center text-sm text-slate-500">
                                            No employees yet. Add one above.
                                        </div>
                                    ) : (
                                        <ul className="mt-5 space-y-3">
                                            {employees.map((emp) => (
                                                <li
                                                    key={emp.id}
                                                    className="flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-slate-900/60 px-4 py-3"
                                                >
                                                    <div className="flex min-w-0 items-center gap-3">
                                                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-violet-400/15 text-sm font-semibold text-violet-300">
                                                            {initials(emp.name)}
                                                        </div>
                                                        <div className="min-w-0">
                                                            <p className="truncate text-sm font-medium text-white">{emp.name}</p>
                                                            <p className="truncate text-xs text-slate-400">
                                                                {emp.email}{emp.phone && ` · ${emp.phone}`}
                                                            </p>
                                                        </div>
                                                    </div>
                                                    <div className="flex shrink-0 items-center gap-3">
                                                        <span className="rounded-full bg-white/5 px-2.5 py-0.5 text-xs text-slate-300">
                                                            {emp.role}
                                                        </span>
                                                        <button
                                                            type="button"
                                                            onClick={() => removeEmployee(emp.id)}
                                                            className="text-xs text-rose-400 transition hover:text-rose-300"
                                                        >
                                                            Remove
                                                        </button>
                                                    </div>
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </section>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </>
    );
}
