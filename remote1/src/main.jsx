import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";
import Remote1App from "./Remote1App.jsx";
import "./App.css";
import "./index.css";
import store from "./store/store.js";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <Remote1App />
      </BrowserRouter>
    </Provider>
  </StrictMode>,
);
