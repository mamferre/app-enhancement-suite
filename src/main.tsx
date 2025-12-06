import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

// Run CSI validation in development
import './lib/csiValidation';

createRoot(document.getElementById("root")!).render(<App />);
