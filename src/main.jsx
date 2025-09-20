import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { store } from "./Store/store.jsx";
import App from "./App.jsx";
import "./index.css";
import ThemeContextProvider from "./Hooks/themeContext.jsx";

createRoot(document.getElementById("root")).render(
  <ThemeContextProvider>
    <Provider store={store}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </Provider>
  </ThemeContextProvider>,
);
