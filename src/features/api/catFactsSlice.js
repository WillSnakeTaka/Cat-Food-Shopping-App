import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const fetchCatFacts = createAsyncThunk("catFacts/fetch", async () => {
  const response = await fetch("https://catfact.ninja/facts?limit=8");
  if (!response.ok) {
    throw new Error("Failed to load cat facts.");
  }
  const data = await response.json();
  return data.data || [];
});

const catFactsSlice = createSlice({
  name: "catFacts",
  initialState: {
    facts: [],
    status: "idle",
    error: "",
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCatFacts.pending, (state) => {
        state.status = "loading";
        state.error = "";
      })
      .addCase(fetchCatFacts.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.facts = action.payload;
      })
      .addCase(fetchCatFacts.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message || "Request failed.";
      });
  },
});

export default catFactsSlice.reducer;
