import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "../features/cart/cartSlice";
import catFactsReducer from "../features/api/catFactsSlice";
import { loadCartState, saveCartState } from "../utils/storage";

const persistedCart = loadCartState();

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    catFacts: catFactsReducer,
  },
  preloadedState: persistedCart ? { cart: persistedCart } : undefined,
});

store.subscribe(() => {
  saveCartState(store.getState().cart);
});
