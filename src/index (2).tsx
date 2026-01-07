import React from "react";
import ReactDOM from "react-dom/client";
import App from "./pages/Login";
import GlobalStyles from "./global";
import { AuthProvider } from "./context/AuthContext";

const root = ReactDOM.createRoot(document.getElementById("root") as HTMLElement);
root.render(
  <React.StrictMode>
    <AuthProvider>
      <GlobalStyles />
      <App />
    </AuthProvider>
  </React.StrictMode>
);
