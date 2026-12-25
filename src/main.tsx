import {createRoot, hydrateRoot} from "react-dom/client";
import {App} from "./app.tsx";
import "./index.css";

const container = document.getElementById("root")!;

// /intranet 沒有預渲染，伺服器回的是首頁 HTML，不可 hydrate
if (container.hasChildNodes() && !window.location.pathname.startsWith("/intranet")) {
    hydrateRoot(container, <App />);
} else {
    createRoot(container).render(<App />);
}
