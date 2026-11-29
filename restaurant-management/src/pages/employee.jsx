import { useMemo, useState } from "react";
import Ferrofluid from "../assets/Ferrofluid";

const menuProducts = [
    { id: 1, name: "Chicken Kottu", category: "Mains", description: "Chopped roti with chicken and vegetables", price: 1450 },
    { id: 2, name: "Fried Rice", category: "Mains", description: "Wok-fried rice with fresh vegetables", price: 1100 },
    { id: 3, name: "Seafood Pasta", category: "Mains", description: "Creamy pasta with fresh seafood", price: 1800 },
    { id: 4, name: "Garden Veg Soup", category: "Starters", description: "Seasonal vegetables in a light broth", price: 650 },
    { id: 5, name: "Chicken Wings", category: "Starters", description: "Crispy wings with house seasoning", price: 950 },
    { id: 6, name: "Lime Soda", category: "Drinks", description: "Fresh lime with sparkling soda", price: 450 },
    { id: 7, name: "Iced Coffee", category: "Drinks", description: "Chilled coffee served over ice", price: 600 },
    { id: 8, name: "Chocolate Cake", category: "Desserts", description: "Rich chocolate cake", price: 700 },
];

const categories = ["All", ...new Set(menuProducts.map((product) => product.category))];

const formatPrice = (amount) =>
    Number(amount).toLocaleString("en-US", { maximumFractionDigits: 2 });

const cardClass =
    "rounded-3xl border border-white/10 bg-[#11151d]/90 p-6 backdrop-blur-md";

const inputClass =
    "w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white outline-none transition focus:border-emerald-400/60 focus:ring-2 focus:ring-emerald-400/20";

export default function Employee() {
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");
    const [cart, setCart] = useState([]);
    const [orderType, setOrderType] = useState("Dine in");
    const [lastOrder, setLastOrder] = useState(null);
    const [nextOrderId, setNextOrderId] = useState(1001);

    const filteredProducts = useMemo(() => {
        const query = search.trim().toLowerCase();
        return menuProducts.filter((product) => {
            const matchesCategory = category === "All" || product.category === category;
            const matchesSearch =
                product.name.toLowerCase().includes(query) ||
                product.description.toLowerCase().includes(query);
            return matchesCategory && matchesSearch;
        });
    }, [category, search]);

    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    const addToOrder = (product) => {
        setLastOrder(null);
        setCart((items) => {
            const existingItem = items.find((item) => item.id === product.id);
            if (existingItem) {
                return items.map((item) =>
                    item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
                );
            }
            return [...items, { ...product, quantity: 1 }];
        });
    };

    const changeQuantity = (productId, change) => {
        setLastOrder(null);
        setCart((items) =>
            items
                .map((item) =>
                    item.id === productId
                        ? { ...item, quantity: item.quantity + change }
                        : item
                )
                .filter((item) => item.quantity > 0)
        );
    };

    const placeOrder = (event) => {
        event.preventDefault();
        if (cart.length === 0) return;

        setLastOrder({
            id: nextOrderId,
            type: orderType,
            items: cart,
            total,
        });
        setNextOrderId((id) => id + 1);
        setCart([]);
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

            <main className="relative z-10 mx-auto max-w-7xl px-6 py-10 lg:px-10">
                <header className="mb-8">
                    <p className="mb-3 text-sm text-slate-400">
                        Employee / <span className="text-emerald-400">New order</span>
                    </p>
                    <h1 className="text-4xl font-bold tracking-tight text-slate-100">
                        Take an order
                    </h1>
                    <p className="mt-2 text-slate-400">
                        Choose menu items, review the order, then place it.
                    </p>
                </header>

                {lastOrder && (
                    <section
                        aria-live="polite"
                        className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-400/30 bg-emerald-400/10 px-5 py-4"
                    >
                        <div>
                            <p className="font-semibold text-emerald-300">
                                Order #{lastOrder.id} placed
                            </p>
                            <p className="mt-1 text-sm text-slate-300">
                                {lastOrder.type}
                                {" · "}{lastOrder.items.reduce((sum, item) => sum + item.quantity, 0)} items
                            </p>
                        </div>
                        <p className="text-lg font-bold text-white">
                            {formatPrice(lastOrder.total)}{" "}
                            <span className="text-sm font-medium text-slate-400">LKR</span>
                        </p>
                    </section>
                )}

                <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_380px]">
                    <section className={cardClass}>
                        <div className="flex flex-wrap items-end justify-between gap-4">
                            <div>
                                <h2 className="text-lg font-semibold text-slate-100">Menu</h2>
                                <p className="mt-1 text-sm text-slate-400">
                                    Select items to add them to the order.
                                </p>
                            </div>
                            <label className="w-full sm:max-w-xs">
                                <span className="sr-only">Search menu</span>
                                <input
                                    type="search"
                                    value={search}
                                    onChange={(event) => setSearch(event.target.value)}
                                    placeholder="Search menu..."
                                    className={inputClass}
                                />
                            </label>
                        </div>

                        <div className="mt-5 flex flex-wrap gap-2">
                            {categories.map((item) => (
                                <button
                                    key={item}
                                    type="button"
                                    onClick={() => setCategory(item)}
                                    className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                                        category === item
                                            ? "bg-emerald-400 text-[#06140d]"
                                            : "border border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/20 hover:text-white"
                                    }`}
                                >
                                    {item}
                                </button>
                            ))}
                        </div>

                        {filteredProducts.length === 0 ? (
                            <p className="mt-6 rounded-2xl border border-dashed border-white/10 px-4 py-10 text-center text-sm text-slate-500">
                                No menu items match your search.
                            </p>
                        ) : (
                            <div className="mt-6 grid gap-3 sm:grid-cols-2 2xl:grid-cols-3">
                                {filteredProducts.map((product) => (
                                    <article
                                        key={product.id}
                                        className="flex flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-4"
                                    >
                                        <div className="flex items-start justify-between gap-3">
                                            <div>
                                                <span className="text-xs font-medium text-emerald-400">
                                                    {product.category}
                                                </span>
                                                <h3 className="mt-1 font-semibold text-slate-100">
                                                    {product.name}
                                                </h3>
                                            </div>
                                            <p className="shrink-0 text-sm font-semibold text-white">
                                                {formatPrice(product.price)}{" "}
                                                <span className="text-xs font-normal text-slate-400">LKR</span>
                                            </p>
                                        </div>
                                        <p className="mt-2 min-h-10 text-sm text-slate-400">
                                            {product.description}
                                        </p>
                                        <button
                                            type="button"
                                            onClick={() => addToOrder(product)}
                                            className="mt-4 w-full rounded-xl border border-emerald-400/60 py-2.5 text-sm font-semibold text-emerald-400 transition hover:bg-emerald-400/10"
                                        >
                                            + Add to order
                                        </button>
                                    </article>
                                ))}
                            </div>
                        )}
                    </section>

                    <aside className={`${cardClass} xl:sticky xl:top-6`}>
                        <div className="flex items-center justify-between">
                            <h2 className="text-lg font-semibold text-slate-100">Current order</h2>
                            <span className="rounded-full bg-emerald-400/10 px-2.5 py-1 text-xs font-semibold text-emerald-400">
                                {totalItems} {totalItems === 1 ? "item" : "items"}
                            </span>
                        </div>

                        <form onSubmit={placeOrder}>
                            <div className="mt-5 grid grid-cols-2 gap-2">
                                {["Dine in", "Takeaway"].map((type) => (
                                    <button
                                        key={type}
                                        type="button"
                                        onClick={() => setOrderType(type)}
                                        className={`rounded-xl border px-3 py-2.5 text-sm font-medium transition ${
                                            orderType === type
                                                ? "border-emerald-400/60 bg-emerald-400/10 text-emerald-300"
                                                : "border-white/10 text-slate-400 hover:text-white"
                                        }`}
                                    >
                                        {type}
                                    </button>
                                ))}
                            </div>

                            <div className="mt-5 max-h-[360px] space-y-3 overflow-y-auto pr-1">
                                {cart.length === 0 ? (
                                    <p className="rounded-2xl border border-dashed border-white/10 px-4 py-8 text-center text-sm text-slate-500">
                                        Your order is empty. Add items from the menu.
                                    </p>
                                ) : (
                                    cart.map((item) => (
                                        <div
                                            key={item.id}
                                            className="rounded-xl border border-white/10 bg-white/[0.03] p-3"
                                        >
                                            <div className="flex justify-between gap-3">
                                                <p className="text-sm font-medium text-slate-100">{item.name}</p>
                                                <p className="shrink-0 text-sm text-slate-300">
                                                    {formatPrice(item.price * item.quantity)} LKR
                                                </p>
                                            </div>
                                            <div className="mt-3 flex items-center justify-between">
                                                <p className="text-xs text-slate-500">
                                                    {formatPrice(item.price)} LKR each
                                                </p>
                                                <div className="flex items-center gap-3">
                                                    <button
                                                        type="button"
                                                        aria-label={`Decrease ${item.name} quantity`}
                                                        onClick={() => changeQuantity(item.id, -1)}
                                                        className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/10 text-slate-300 transition hover:border-white/30 hover:text-white"
                                                    >
                                                        −
                                                    </button>
                                                    <span className="min-w-4 text-center text-sm text-white">
                                                        {item.quantity}
                                                    </span>
                                                    <button
                                                        type="button"
                                                        aria-label={`Increase ${item.name} quantity`}
                                                        onClick={() => changeQuantity(item.id, 1)}
                                                        className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/10 text-slate-300 transition hover:border-white/30 hover:text-white"
                                                    >
                                                        +
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>

                            <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                                <span className="text-sm text-slate-400">Total</span>
                                <span className="text-xl font-bold text-white">
                                    {formatPrice(total)}{" "}
                                    <span className="text-sm font-medium text-slate-400">LKR</span>
                                </span>
                            </div>

                            <button
                                type="submit"
                                disabled={cart.length === 0}
                                className="mt-5 w-full rounded-xl bg-emerald-400 px-4 py-3.5 font-semibold text-[#06140d] transition hover:bg-emerald-300 disabled:cursor-not-allowed disabled:bg-white/10 disabled:text-slate-500"
                            >
                                Place order
                            </button>
                            <p className="mt-3 text-center text-xs text-slate-500">
                                Demo only — orders are not saved to a server.
                            </p>
                        </form>
                    </aside>
                </div>
            </main>
        </div>
    );
}
