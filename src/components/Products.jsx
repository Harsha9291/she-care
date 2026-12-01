import { useEffect, useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Check, Clock, Leaf, Search, ShoppingCart } from "lucide-react";

import { useCart } from "../context/CartContext";
import { discountPct, errMsg, fetchProducts, formatINR, productImage } from "../api/shop";
import { CATEGORIES, categorySlug } from "../data/products";

export function ProductCard({ product, index = 0 }) {
  const { addItem, items } = useCart();
  const [added, setAdded] = useState(false);

  const inCart = items.find((i) => i.productId === product._id)?.quantity || 0;
  const comingSoon = product.status === "coming_soon";
  const outOfStock = !comingSoon && product.stock <= 0;
  const maxed = !comingSoon && inCart >= product.stock;
  const off = discountPct(product.price, product.mrp);

  const handleAdd = () => {
    addItem(product, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  };

  return (
    <motion.article
      id={product.slug}
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: (index % 4) * 0.08 }}
      className="group flex scroll-mt-24 flex-col overflow-hidden rounded-3xl border border-[#E3EBDD] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
    >
      <Link
        to={`/products/${product.slug}`}
        className="relative flex h-[250px] items-center justify-center overflow-hidden bg-[#EEF4E8] p-3 sm:h-[280px]"
      >
        <img
          src={productImage(product)}
          alt={product.name}
          loading="lazy"
          className={`h-full w-full rounded-2xl object-contain transition-all duration-500 group-hover:scale-105 ${
            comingSoon ? "scale-105 blur-[3px] brightness-90 saturate-75" : ""
          }`}
        />
        {comingSoon && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#103B23]/20 backdrop-blur-[2px]">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/40 bg-[#173D25]/90 px-4 py-1.5 text-xs font-extrabold uppercase tracking-widest text-[#B8E98A] shadow-md">
              <Clock size={13} />
              Coming Soon
            </span>
          </div>
        )}
        {off > 0 && !comingSoon && (
          <span className="absolute left-4 top-4 rounded-full bg-[#173D25] px-3 py-1 text-[11px] font-extrabold text-[#B8E98A]">
            {off}% OFF
          </span>
        )}
        {outOfStock && (
          <span className="absolute right-4 top-4 rounded-full bg-rose-600 px-3 py-1 text-[11px] font-bold text-white">
            Out of stock
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold text-[#78A65C]">
            {product.subtitle || product.category}
          </span>
          <div className="flex items-center gap-2">
            {product.packSize && (
              <span className="rounded-full bg-[#FFF6E5] px-3 py-1 text-[11px] font-bold text-[#9A5B13]">
                {product.packSize}
              </span>
            )}
            {product.tag && (
              <span className="rounded-full bg-[#F0F6EB] px-3 py-1 text-[11px] font-bold text-[#568746]">
                {product.tag}
              </span>
            )}
          </div>
        </div>

        <Link to={`/products/${product.slug}`}>
          <h3 className="mt-3 text-xl font-extrabold text-[#173D25] hover:text-[#47823A]">
            {product.name}
          </h3>
        </Link>

        <p className="mt-3 line-clamp-3 text-sm leading-7 text-gray-500">{product.description}</p>

        <div className="mt-auto flex items-center justify-between gap-3 border-t border-gray-100 pt-5">
          {comingSoon ? (
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-400">
              <Clock size={14} />
              Available at launch
            </span>
          ) : (
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-extrabold text-[#173D25]">{formatINR(product.price)}</span>
              {off > 0 && (
                <span className="text-sm text-gray-400 line-through">{formatINR(product.mrp)}</span>
              )}
            </div>
          )}

          {comingSoon ? (
            <span
              aria-disabled="true"
              className="inline-flex cursor-not-allowed items-center gap-2 rounded-full bg-[#FFF6E5] px-4 py-2.5 text-sm font-bold text-[#9A5B13]"
            >
              <Clock size={16} />
              Coming Soon
            </span>
          ) : (
            <button
              type="button"
              onClick={handleAdd}
              disabled={outOfStock || maxed}
              className="inline-flex items-center gap-2 rounded-full bg-[#173D25] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#47823A] disabled:cursor-not-allowed disabled:bg-gray-300"
            >
              {added ? <Check size={16} /> : <ShoppingCart size={16} />}
              {outOfStock ? "Sold out" : maxed ? "Max in cart" : added ? "Added" : "Add to cart"}
            </button>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default function Products() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState(CATEGORIES);
  const location = useLocation();
  const [category, setCategory] = useState("");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("default");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let alive = true;
    setLoading(true);
    fetchProducts({ sort })
      .then((d) => {
        if (!alive) return;
        setProducts(d.data || []);
        setCategories(d.categories || []);
        setError("");
      })
      .catch((e) => alive && setError(errMsg(e, "Couldn't load products. Please try again.")))
      .finally(() => alive && setLoading(false));
    return () => {
      alive = false;
    };
  }, [sort]);

  // Navbar links like /products#menstrual-cups → show all and scroll to that section
  useEffect(() => {
    if (loading || !location.hash) return;
    const id = decodeURIComponent(location.hash.slice(1));
    setCategory("");
    setSearch("");
    const t = setTimeout(
      () => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" }),
      150
    );
    return () => clearTimeout(t);
  }, [location.hash, loading]);

  const visible = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter(
      (p) =>
        (!category || p.category === category) &&
        (!q || [p.name, p.category, p.flavour, p.tag].some((v) => v?.toLowerCase().includes(q)))
    );
  }, [products, category, search]);

  const anyAvailable = products.some((p) => p.status === "active");

  // "All" view is grouped by category so each category has its own anchor
  const sections = category
    ? [{ name: category, items: visible }]
    : categories
        .map((c) => ({ name: c, items: visible.filter((p) => p.category === c) }))
        .filter((g) => g.items.length);

  return (
    <section id="products" className="scroll-mt-20 bg-[#F7FAF3] px-5 py-16 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        {/* HEADING */}
        <div id="all-products" className="mx-auto mb-10 max-w-2xl scroll-mt-24 text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#E7F3DF] px-4 py-2 text-xs font-bold tracking-wider text-[#347A38]">
            <Leaf size={15} />
            PadKingoo Products
          </span>
          <h2 className="mt-4 text-3xl font-extrabold text-[#173D25] sm:text-4xl">
            Find Your Everyday
            <span className="text-[#68A844]"> Comfort</span>
          </h2>
          <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base">
            {anyAvailable
              ? "Herbal-inspired period care, delivered to your door. Cash on delivery available."
              : "Our complete herbal period-care range is in preparation. Preview the products below — all variants are Coming Soon."}
          </p>
        </div>

        {/* COMING SOON BANNER */}
        {!loading && !anyAvailable && (
          <div className="mb-10 rounded-3xl bg-[#103B23] px-6 py-8 text-white sm:flex sm:items-center sm:justify-between sm:px-9">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#B8E98A]">
                <Clock size={13} />
                Coming Soon
              </div>
              <h3 className="mt-3 text-2xl font-extrabold">All Products — Coming Soon</h3>
              <p className="mt-2 max-w-xl text-sm leading-6 text-green-100/75">
                We are putting the finishing touches on our pads, menstrual cups, panty liners, period
                underwear and tampons. Ordering opens at launch — stay tuned!
              </p>
            </div>
            <a
              href={`#${categorySlug(CATEGORIES[0])}`}
              className="mt-5 inline-flex shrink-0 items-center gap-2 rounded-full bg-[#B8E98A] px-5 py-3 text-sm font-bold text-[#173D25] transition hover:bg-white sm:mt-0"
            >
              <span className="text-black">Preview Range</span>
              <ArrowRight color="black" size={16} />
            </a>
          </div>
        )}

        {/* FILTERS */}
        <div className="mb-8 flex flex-col gap-3 rounded-2xl border border-[#E3EBDD] bg-white p-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {["", ...categories].map((c) => (
              <button
                key={c || "all"}
                type="button"
                onClick={() => setCategory(c)}
                className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                  category === c ? "bg-[#173D25] text-white" : "bg-[#F0F6EB] text-[#173D25] hover:bg-[#E2EFD9]"
                }`}
              >
                {c || "All"}
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <label className="flex flex-1 items-center gap-2 rounded-full bg-[#F7FAF3] px-4 py-2 sm:w-56">
              <Search size={15} className="text-[#68A844]" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search products"
                className="w-full bg-transparent text-sm outline-none"
              />
            </label>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="rounded-full bg-[#F7FAF3] px-3 py-2 text-xs font-semibold text-[#173D25] outline-none"
            >
              <option value="default">Featured</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
              <option value="newest">Newest</option>
            </select>
          </div>
        </div>

        {/* GRID */}
        {loading ? (
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((i) => (
              <div key={i} className="h-[460px] animate-pulse rounded-3xl bg-white" />
            ))}
          </div>
        ) : error ? (
          <div className="rounded-3xl border border-rose-100 bg-white p-10 text-center">
            <p className="font-semibold text-rose-700">{error}</p>
            <button
              type="button"
              onClick={() => setSort((s) => (s === "default" ? "newest" : "default"))}
              className="mt-4 rounded-full bg-[#173D25] px-5 py-2 text-sm font-bold text-white"
            >
              Retry
            </button>
          </div>
        ) : visible.length === 0 ? (
          <div className="rounded-3xl bg-white p-12 text-center text-sm text-gray-500">
            No products match your filters.
          </div>
        ) : (
          <div className="space-y-14">
            {sections.map((g) => (
              <div key={g.name} id={categorySlug(g.name)} className="scroll-mt-24">
                {sections.length > 1 && (
                  <h3 className="mb-6 flex items-center gap-3 text-2xl font-extrabold text-[#173D25]">
                    {g.name}
                    <span className="rounded-full bg-[#E7F3DF] px-3 py-1 text-xs font-bold text-[#347A38]">
                      {g.items.length}
                    </span>
                  </h3>
                )}
                <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
                  {g.items.map((p, i) => (
                    <ProductCard key={p._id} product={p} index={i} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
