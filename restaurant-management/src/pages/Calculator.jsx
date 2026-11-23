import { useState } from "react";
import Ferrofluid from "../assets/Ferrofluid"; // keep your existing import path

const card =
    "rounded-2xl border border-white/10 bg-slate-900/70 backdrop-blur-md p-6";
const label = "block text-sm text-slate-300 mb-1.5";
const input =
    "w-full rounded-lg border border-white/10 bg-slate-900/80 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none focus:border-emerald-400/60 focus:ring-1 focus:ring-emerald-400/40";

const fmt = (n) =>
    Number.isFinite(n) ? Math.round(n).toLocaleString("en-LK") : "0";

export default function Calculator() {
    const [pred, setPred] = useState({
        customers: "",
        spend: "",
        days: "26",
        growth: "0",
        foodCost: "35",
    });
    const [ingredient, setIngredient] = useState({ name: "", cost: "" });
    const [ingredients, setIngredients] = useState([]);

    const setP = (k) => (e) => setPred({ ...pred, [k]: e.target.value });

    // Front-end only math
    const customers = parseFloat(pred.customers) || 0;
    const spend = parseFloat(pred.spend) || 0;
    const days = parseFloat(pred.days) || 0;
    const growth = parseFloat(pred.growth) || 0;
    const foodCost = parseFloat(pred.foodCost) || 0;

    const monthly = customers * spend * days * (1 + growth / 100);
    const weekly = monthly / 4.33;
    const yearly = monthly * 12;
    const ingredientCost = monthly * (foodCost / 100);
    const grossProfit = monthly - ingredientCost;

    const addIngredient = (e) => {
        e.preventDefault();
        if (!ingredient.name.trim() || !(parseFloat(ingredient.cost) > 0)) return;
        setIngredients([
            ...ingredients,
            { name: ingredient.name.trim(), cost: parseFloat(ingredient.cost) },
        ]);
        setIngredient({ name: "", cost: "" });
    };

    const removeIngredient = (id) =>
        setIngredients(ingredients.filter((i) => i.id !== id));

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
                        <p className="text-sm text-slate-400">
                            Tools / <span className="text-emerald-400">Calculator</span>
                        </p>
                        <h1 className="mt-2 text-4xl font-bold text-white">Calculator</h1>
                        <p className="mt-2 text-sm text-slate-400">
                            Predict your revenue and keep your ingredient costs handy.
                        </p>

                        <div className="mt-8 grid gap-6 lg:grid-cols-3">
                            {/* Left column */}
                            <div className="space-y-6 lg:col-span-2">
                                {/* Revenue prediction inputs */}
                                <section className={card}>
                                    <h2 className="text-base font-semibold text-white">Revenue prediction</h2>
                                    <div className="mt-5 grid gap-4 sm:grid-cols-2">
                                        <div>
                                            <label className={label}>Average customers per day</label>
                                            <input type="number" min="0" className={input} placeholder="e.g. 70" value={pred.customers} onChange={setP("customers")} />
                                        </div>
                                        <div>
                                            <label className={label}>Average spend per customer</label>
                                            <div className="relative">
                                                <input type="number" min="0" className={input} placeholder="0.00" value={pred.spend} onChange={setP("spend")} />
                                                <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[11px] text-slate-400">LKR</span>
                                            </div>
                                        </div>
                                        <div>
                                            <label className={label}>Open days per month</label>
                                            <input type="number" min="1" max="31" className={input} value={pred.days} onChange={setP("days")} />
                                        </div>
                                        <div>
                                            <label className={label}>Expected growth (%)</label>
                                            <input type="number" className={input} value={pred.growth} onChange={setP("growth")} />
                                        </div>
                                        <div className="sm:col-span-2">
                                            <label className={label}>Food cost share of revenue (%)</label>
                                            <input type="number" min="0" max="100" className={input} value={pred.foodCost} onChange={setP("foodCost")} />
                                        </div>
                                    </div>
                                </section>

                                {/* Add ingredient */}
                                <section className={card}>
                                    <h2 className="text-base font-semibold text-white">Add ingredient</h2>
                                    <form onSubmit={addIngredient} className="mt-5 grid gap-4 sm:grid-cols-2">
                                        <div>
                                            <label className={label}>Ingredient name</label>
                                            <input className={input} placeholder="e.g. Red Onion" value={ingredient.name} onChange={(e) => setIngredient({ ...ingredient, name: e.target.value })} />
                                        </div>
                                        <div>
                                            <label className={label}>Cost per kg</label>
                                            <div className="relative">
                                                <input type="number" min="0" className={input} placeholder="0.00" value={ingredient.cost} onChange={(e) => setIngredient({ ...ingredient, cost: e.target.value })} />
                                                <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[11px] text-slate-400">LKR</span>
                                            </div>
                                        </div>
                                        <button
                                            type="submit"
                                            className="sm:col-span-2 rounded-lg border border-emerald-400/60 py-2.5 text-sm font-medium text-emerald-400 transition hover:bg-emerald-400/10"
                                        >
                                            + Add ingredient
                                        </button>
                                    </form>
                                </section>

                                {/* Ingredient list */}
                                <section className={card}>
                                    <div className="flex items-center gap-2">
                                        <h2 className="text-base font-semibold text-white">Ingredients</h2>
                                        <span className="rounded-full bg-emerald-400/10 px-2 py-0.5 text-xs text-emerald-400">
                                            {ingredients.length}
                                        </span>
                                    </div>
                                    {ingredients.length === 0 ? (
                                        <div className="mt-5 rounded-xl border border-dashed border-white/10 py-8 text-center text-sm text-slate-500">
                                            No ingredients yet. Add one above.
                                        </div>
                                    ) : (
                                        <ul className="mt-5 space-y-3">
                                            {ingredients.map((i) => (
                                                <li key={i.id} className="flex items-center justify-between rounded-xl border border-white/10 bg-slate-900/60 px-4 py-3">
                                                    <span className="text-sm font-medium text-white">{i.name}</span>
                                                    <div className="flex items-center gap-4">
                                                        <span className="text-sm text-slate-300">
                                                            {fmt(i.cost)} <span className="text-[11px] text-slate-400">LKR / kg</span>
                                                        </span>
                                                        <button type="button" onClick={() => removeIngredient(i.id)} className="text-xs text-rose-400 transition hover:text-rose-300">
                                                            Remove
                                                        </button>
                                                    </div>
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </section>
                            </div>

                            {/* Right: prediction summary */}
                            <aside className={`${card} h-fit lg:sticky lg:top-6`}>
                                <h2 className="border-b border-white/10 pb-4 text-base font-semibold text-white">
                                    Prediction summary
                                </h2>
                                <p className="mt-4 text-sm text-slate-400">Predicted monthly revenue</p>
                                <p className="mt-1 text-3xl font-bold text-emerald-400">
                                    {fmt(monthly)} <span className="text-sm font-medium text-slate-300">LKR</span>
                                </p>

                                <div className="mt-5 space-y-3 text-sm">
                                    {[
                                        ["Weekly", fmt(weekly)],
                                        ["Yearly", fmt(yearly)],
                                        ["Est. ingredient cost / month", fmt(ingredientCost)],
                                        ["Est. gross profit / month", fmt(grossProfit)],
                                    ].map(([k, v]) => (
                                        <div key={k} className="flex items-center justify-between rounded-lg bg-slate-900/80 px-3.5 py-2.5">
                                            <span className="text-slate-300">{k}</span>
                                            <span className="font-medium text-white">
                                                {v} <span className="text-[11px] text-slate-400">LKR</span>
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </aside>
                        </div>
                    </div>
                </main>
            </div>
        </>
    );
}
