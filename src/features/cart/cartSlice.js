import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: [],
  },
  reducers: {
    addToCart(state, action) {
      const { product, size } = action.payload;
      const existing = state.items.find(
        (item) => item.productId === product.id && item.size === size
      );

      if (existing) {
        existing.quantity += 1;
        return;
      }

      state.items.push({
        productId: product.id,
        name: product.name,
        brand: product.brand,
        image: product.image,
        price: product.price,
        size,
        quantity: 1,
      });
    },
    removeFromCart(state, action) {
      const { productId, size } = action.payload;
      state.items = state.items.filter(
        (item) => !(item.productId === productId && item.size === size)
      );
    },
    setQuantity(state, action) {
      const { productId, size, quantity } = action.payload;
      const item = state.items.find(
        (entry) => entry.productId === productId && entry.size === size
      );
      if (item) {
        item.quantity = Math.max(1, quantity);
      }
    },
    clearCart(state) {
      state.items = [];
    },
  },
});

export const { addToCart, removeFromCart, setQuantity, clearCart } = cartSlice.actions;

export const selectCartCount = (state) =>
  state.cart.items.reduce((sum, item) => sum + item.quantity, 0);

export const selectCartTotal = (state) =>
  state.cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0);

export default cartSlice.reducer;
