import Ferrofluid from "../assets/Ferrofluid";

const employee = {
    name: "Nimal Silva",
    email: "nimal@spicegarden.lk",
    phone: "+94 71 555 0101",
    role: "Chef",
    employeeId: "EMP-001",
    restaurant: "Spice Garden Restaurant",
    joined: "September 2026",
    status: "Active",
};

const cardClass =
    "rounded-2xl border border-white/10 bg-slate-900/70 p-6 backdrop-blur-md";

const initials = employee.name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");

function Detail({ label, value }) {
    return (
        <div className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">
            <dt className="text-xs uppercase tracking-wide text-slate-500">{label}</dt>
            <dd className="mt-1 break-words text-sm font-medium text-slate-200">{value}</dd>
        </div>
    );
}

export default function EmployeeAccount() {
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

            <main className="relative z-10 mx-auto max-w-5xl px-6 py-10">
                <header className="mb-8">
                    <p className="text-sm text-slate-400">
                        Employee / <span className="text-emerald-400">Account</span>
                    </p>
                    <h1 className="mt-2 text-4xl font-bold tracking-tight text-white">
                        My account
                    </h1>
                    <p className="mt-2 text-sm text-slate-400">
                        Your personal and employment details.
                    </p>
                </header>

                <div className="grid items-start gap-6 lg:grid-cols-[280px_minmax(0,1fr)]">
                    <section className={`${cardClass} text-center`}>
                        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-400/15 text-2xl font-bold text-emerald-400 ring-1 ring-emerald-400/40">
                            {initials}
                        </div>
                        <h2 className="mt-4 text-xl font-semibold text-white">{employee.name}</h2>
                        <span className="mt-2 inline-flex rounded-full bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-400">
                            {employee.role}
                        </span>
                        <p className="mt-4 text-sm text-slate-400">{employee.restaurant}</p>
                        <div className="mt-5 border-t border-white/10 pt-5">
                            <span className="inline-flex items-center gap-2 text-sm text-slate-300">
                                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                                {employee.status}
                            </span>
                        </div>
                    </section>

                    <div className="space-y-6">
                        <section className={cardClass}>
                            <h2 className="text-base font-semibold text-white">Personal details</h2>
                            <dl className="mt-5 grid gap-3 sm:grid-cols-2">
                                <Detail label="Full name" value={employee.name} />
                                <Detail label="Email address" value={employee.email} />
                                <Detail label="Phone number" value={employee.phone} />
                            </dl>
                        </section>

                        <section className={cardClass}>
                            <h2 className="text-base font-semibold text-white">Employment details</h2>
                            <dl className="mt-5 grid gap-3 sm:grid-cols-2">
                                <Detail label="Employee ID" value={employee.employeeId} />
                                <Detail label="Role" value={employee.role} />
                                <Detail label="Restaurant" value={employee.restaurant} />
                                <Detail label="Joined" value={employee.joined} />
                            </dl>
                        </section>
                    </div>
                </div>
            </main>
        </div>
    );
}
