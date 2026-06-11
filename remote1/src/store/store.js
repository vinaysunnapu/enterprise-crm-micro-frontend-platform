import { configureStore } from "@reduxjs/toolkit";
import themeReducer from "./themeSlice.js";

const storeKey = "__MF_THEME_STORE__";

function createAppStore() {
  return configureStore({
    reducer: {
      theme: themeReducer,
    },
  });
}

const globalStore = globalThis[storeKey];
const store = globalStore ?? createAppStore();

if (!globalStore) {
  globalThis[storeKey] = store;
}

export default store;
