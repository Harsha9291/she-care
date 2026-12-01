import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "padkingoo_cart";
const CartContext = createContext(null);

const readCart = () => {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(parsed) ? parsed.filter((i) => i?.productId && i.quantity > 0) : [];
  } catch {
    return [];
  }
};

/**
 * Cart lives in localStorage as a snapshot { productId, name, slug, image, price, quantity }.
 * The snapshot is only for display; the server re-prices everything on quote/checkout.
 */
export function CartProvider({ children }) {
  const [items, setItems] = useState(readCart);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  // Keep multiple tabs in sync
  useEffect(() => {
    const onStorage = (e) => e.key === STORAGE_KEY && setItems(readCart());
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const addItem = useCallback((product, quantity = 1) => {
    setItems((prev) => {
      const id = product._id || product.productId;
      const existing = prev.find((i) => i.productId === id);
      const max = product.stock ?? existing?.stock ?? 99;
      if (existing) {
        return prev.map((i) =>
          i.productId === id ? { ...i, quantity: Math.min(i.quantity + quantity, max) } : i
        );
      }
      return [
        ...prev,
        {
          productId: id,
          name: product.name,
          slug: product.slug,
          image: product.images?.[0] || product.image || "",
          price: product.price,
          mrp: product.mrp,
          stock: product.stock,
          packSize: product.packSize,
          quantity: Math.min(quantity, max),
        },
      ];
    });
  }, []);

  const updateQuantity = useCallback((productId, quantity) => {
    setItems((prev) =>
      quantity < 1
        ? prev.filter((i) => i.productId !== productId)
        : prev.map((i) => (i.productId === productId ? { ...i, quantity } : i))
    );
  }, []);

  const removeItem = useCallback(
    (productId) => setItems((prev) => prev.filter((i) => i.productId !== productId)),
    []
  );

  const clearCart = useCallback(() => setItems([]), []);

  // Apply fresh server data (price/stock/name) to the snapshot
  const syncFromQuote = useCallback((lines = []) => {
    const byId = new Map(lines.map((l) => [String(l.product), l]));
    setItems((prev) =>
      prev.map((i) => {
        const l = byId.get(i.productId);
        return l ? { ...i, name: l.name, price: l.price, mrp: l.mrp, stock: l.stock, image: l.image || i.image } : i;
      })
    );
  }, []);

  const value = useMemo(
    () => ({
      items,
      count: items.reduce((s, i) => s + i.quantity, 0),
      subtotal: items.reduce((s, i) => s + i.price * i.quantity, 0),
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      syncFromQuote,
    }),
    [items, addItem, updateQuantity, removeItem, clearCart, syncFromQuote]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
};
