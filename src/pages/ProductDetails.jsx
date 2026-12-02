import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Check, Clock, Minus, Plus, ShieldCheck, ShoppingCart, Truck } from "lucide-react";

import { useCart } from "../context/CartContext";
import { discountPct, errMsg, fetchProduct, formatINR, imgUrl } from "../api/shop";
import { ProductCard } from "../components/Products";
import Seo, { absoluteUrl, breadcrumbLd } from "../components/Seo";

export default function ProductDetails() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { addItem, items } = useCart();

  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [activeImg, setActiveImg] = useState(0);
  const [qty, setQty] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [added, setAdded] = useState(false);

  useEffect(() => {
    let alive = true;
    setLoading(true);
    setActiveImg(0);
    setQty(1);
    fetchProduct(slug)
      .then((d) => {
        if (!alive) return;
        setProduct(d.data);
        setRelated(d.related || []);
        setError("");
      })
      .catch((e) => alive && setError(errMsg(e, "Product not found")))
      .finally(() => alive && setLoading(false));
    return () => {
      alive = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-[#F7FAF3]">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-emerald-600 border-r-transparent" />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 bg-[#F7FAF3] p-6 text-center">
        <Seo title="Product not found" noindex />
        <p className="text-lg font-bold text-[#173D25]">{error || "Product not found"}</p>
        <Link to="/products" className="rounded-full bg-[#173D25] px-5 py-2.5 text-sm font-bold text-white">
          Back to products
        </Link>
      </div>
    );
  }

  const comingSoon = product.status === "coming_soon";
  const inCart = items.find((i) => i.productId === product._id)?.quantity || 0;
  const available = Math.max(product.stock - inCart, 0);
  const outOfStock = !comingSoon && product.stock <= 0;
  const off = discountPct(product.price, product.mrp);
  const images = product.images?.length ? product.images : [""];

  const add = (goToCart) => {
    addItem(product, Math.min(qty, available));
    if (goToCart) navigate("/cart");
    else {
      setAdded(true);
      setTimeout(() => setAdded(false), 1500);
    }
  };

  const productLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: images.filter(Boolean).map((src) => absoluteUrl(imgUrl(src))),
    brand: { "@type": "Brand", name: "PadKingoo" },
    category: product.category,
    ...(product.sku ? { sku: product.sku } : {}),
    // Only list a price for products that can actually be bought
    ...(!comingSoon && {
      offers: {
        "@type": "Offer",
        priceCurrency: "INR",
        price: product.price,
        availability: outOfStock ? "https://schema.org/OutOfStock" : "https://schema.org/InStock",
        url: absoluteUrl(`/products/${product.slug}`),
      },
    }),
  };

  return (
    <div className="bg-[#F7FAF3] px-5 py-10 sm:px-8 lg:px-12">
      <Seo
        title={`${product.name}${comingSoon ? " – Coming Soon" : ""}`}
        description={`${product.description} ${product.packSize ? `${product.packSize}.` : ""} ${
          comingSoon ? "Launching soon from PadKingoo." : "Cash on delivery available."
        }`}
        image={imgUrl(images[0])}
        type="product"
        jsonLd={[
          productLd,
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Products", path: "/products" },
            { name: product.name, path: `/products/${product.slug}` },
          ]),
        ]}
      />
      <div className="mx-auto max-w-6xl">
        <Link
          to="/products"
          className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-[#47823A] hover:text-[#173D25]"
        >
          <ArrowLeft size={16} /> All products
        </Link>

        <div className="grid gap-10 rounded-3xl border border-[#E3EBDD] bg-white p-5 shadow-sm sm:p-8 lg:grid-cols-2">
          {/* GALLERY */}
          <div>
            <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-2xl bg-[#EEF4E8] p-4">
              <img
                src={imgUrl(images[activeImg])}
                alt={product.name}
                fetchPriority="high"
                decoding="async"
                className={`h-full w-full object-contain ${comingSoon ? "blur-[3px]" : ""}`}
              />
              {comingSoon && (
                <span className="absolute inline-flex items-center gap-1.5 rounded-full bg-[#173D25]/90 px-4 py-1.5 text-xs font-extrabold uppercase tracking-widest text-[#B8E98A]">
                  <Clock size={13} /> Coming Soon
                </span>
              )}
            </div>
            {images.length > 1 && (
              <div className="mt-3 flex gap-2 overflow-x-auto">
                {images.map((src, i) => (
                  <button
                    key={src + i}
                    type="button"
                    onClick={() => setActiveImg(i)}
                    className={`h-20 w-20 shrink-0 overflow-hidden rounded-xl border-2 bg-[#EEF4E8] ${
                      i === activeImg ? "border-[#47823A]" : "border-transparent"
                    }`}
                  >
                    <img src={imgUrl(src)} alt="" className="h-full w-full object-contain" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* INFO */}
          <div className="flex flex-col">
            <div className="flex flex-wrap gap-2">
              <span className="rounded-full bg-[#F0F6EB] px-3 py-1 text-[11px] font-bold text-[#568746]">
                {product.category}
              </span>
              {product.flavour && (
                <span className="rounded-full bg-[#F3ECFD] px-3 py-1 text-[11px] font-bold text-[#6B4BA1]">
                  {product.flavour}
                </span>
              )}
              {product.tag && (
                <span className="rounded-full bg-[#FFF6E5] px-3 py-1 text-[11px] font-bold text-[#9A5B13]">
                  {product.tag}
                </span>
              )}
            </div>

            <h1 className="mt-4 text-3xl font-extrabold text-[#173D25] sm:text-4xl">{product.name}</h1>
            {product.subtitle && <p className="mt-1 font-semibold text-[#78A65C]">{product.subtitle}</p>}

            {!comingSoon && (
              <div className="mt-5 flex items-baseline gap-3">
                <span className="text-3xl font-extrabold text-[#173D25]">{formatINR(product.price)}</span>
                {off > 0 && (
                  <>
                    <span className="text-lg text-gray-400 line-through">{formatINR(product.mrp)}</span>
                    <span className="rounded-full bg-[#173D25] px-2.5 py-0.5 text-xs font-bold text-[#B8E98A]">
                      {off}% OFF
                    </span>
                  </>
                )}
              </div>
            )}
            {product.packSize && <p className="mt-1 text-sm text-gray-500">{product.packSize} · inclusive of all taxes</p>}

            <p className="mt-5 text-sm leading-7 text-gray-600">{product.description}</p>

            {product.features?.length > 0 && (
              <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                {product.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm font-medium text-[#173D25]">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#E7F3DF] text-[#347A38]">
                      <Check size={12} />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-auto pt-8">
              {comingSoon ? (
                <>
                  <div className="rounded-2xl bg-[#FFF6E5] p-4 text-sm font-semibold text-[#9A5B13]">
                    This product is launching soon. Ordering opens at launch!
                  </div>
                  <button
                    type="button"
                    disabled
                    className="mt-4 flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-full bg-slate-200 px-6 py-3.5 font-bold text-slate-500"
                  >
                    <Clock size={18} />
                    Coming Soon
                  </button>
                </>
              ) : outOfStock ? (
                <div className="rounded-2xl bg-rose-50 p-4 text-sm font-semibold text-rose-700">
                  Currently out of stock.
                </div>
              ) : (
                <>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center rounded-full border border-[#E3EBDD]">
                      <button
                        type="button"
                        onClick={() => setQty((q) => Math.max(1, q - 1))}
                        className="flex h-11 w-11 items-center justify-center text-[#173D25]"
                        aria-label="Decrease quantity"
                      >
                        <Minus size={16} />
                      </button>
                      <span className="w-8 text-center font-bold">{qty}</span>
                      <button
                        type="button"
                        onClick={() => setQty((q) => Math.min(available || 1, q + 1))}
                        className="flex h-11 w-11 items-center justify-center text-[#173D25]"
                        aria-label="Increase quantity"
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                    <span className="text-xs text-gray-500">
                      {product.stock <= 10 ? `Only ${product.stock} left` : "In stock"}
                      {inCart > 0 && ` · ${inCart} in cart`}
                    </span>
                  </div>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    <button
                      type="button"
                      disabled={available <= 0}
                      onClick={() => add(false)}
                      className="flex items-center justify-center gap-2 rounded-full border-2 border-[#173D25] px-6 py-3 font-bold text-[#173D25] transition hover:bg-[#F0F6EB] disabled:opacity-50"
                    >
                      {added ? <Check size={18} /> : <ShoppingCart size={18} />}
                      {available <= 0 ? "Max in cart" : added ? "Added to cart" : "Add to cart"}
                    </button>
                    <button
                      type="button"
                      disabled={available <= 0 && inCart === 0}
                      onClick={() => (available > 0 ? add(true) : navigate("/cart"))}
                      className="rounded-full bg-[#173D25] px-6 py-3 font-bold text-white transition hover:bg-[#47823A] disabled:opacity-50"
                    >
                      Buy now
                    </button>
                  </div>
                </>
              )}

              <div className="mt-6 grid gap-3 text-xs text-gray-600 sm:grid-cols-2">
                <div className="flex items-center gap-2">
                  <Truck size={16} className="text-[#47823A]" /> Cash on delivery available
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck size={16} className="text-[#47823A]" /> Hygienically sealed packs
                </div>
              </div>
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <div className="mt-14">
            <h2 className="mb-6 text-2xl font-extrabold text-[#173D25]">You may also like</h2>
            <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {related.slice(0, 3).map((p, i) => (
                <ProductCard key={p._id} product={p} index={i} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
