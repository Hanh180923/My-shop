import React, { createContext, useContext, useState } from "react";

const AppContext = createContext();

export function AppProvider({ children }) {
  const [cart, setCart] = useState([]); // items: {product, qty}
  const [selectedProduct, setSelectedProduct] = useState(null); // dùng cho AIStyleModal

  // Thêm sản phẩm vào giỏ
  const addToCart = (product, qty = 1) => {
    setCart((prev) => {
      const found = prev.find((p) => p.product.id === product.id);
      if (found)
        return prev.map((p) =>
          p.product.id === product.id ? { ...p, qty: p.qty + qty } : p
        );
      return [...prev, { product, qty }];
    });
  };

  // Xóa sản phẩm khỏi giỏ
  const removeFromCart = (productId) =>
    setCart((prev) => prev.filter((p) => p.product.id !== productId));

  // Cập nhật số lượng
  const updateQty = (productId, qty) =>
    setCart((prev) =>
      prev.map((p) =>
        p.product.id === productId ? { ...p, qty: Math.max(1, qty) } : p
      )
    );

  // Xóa toàn bộ giỏ
  const clearCart = () => setCart([]);

  // Tổng tiền
  const total = cart.reduce((s, it) => s + it.product.price * it.qty, 0);

  // Mở modal gợi ý AI
  const openAIStyle = (product) => setSelectedProduct(product);
  const closeAIStyle = () => setSelectedProduct(null);

  return (
    <AppContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQty,
        clearCart,
        total,
        selectedProduct,
        openAIStyle,
        closeAIStyle,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
