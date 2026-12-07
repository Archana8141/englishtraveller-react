
import React from "react";
import ReactDOM from "react-dom/client";


// Bootstrap CSS
import "bootstrap/dist/css/bootstrap.min.css";

// Global CSS (Roboto font + scroll reveal animation)
import "./index.css";

// Bootstrap JavaScript
import "bootstrap/dist/js/bootstrap.bundle.min.js";

// Main application
import App from "./App";

ReactDOM.createRoot(document.getElementById("root")).render(
    <React.StrictMode>
        <App />
    </React.StrictMode>
);
