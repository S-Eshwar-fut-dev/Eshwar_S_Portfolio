import { Analytics } from "@vercel/analytics/react";
import { hydrateRoot } from "react-dom/client";
import App from "./App";
import "./style.css";

const root = document.getElementById("root");
if (!root) throw Error("Missing root element");
hydrateRoot(
  root,
  <>
    <App path={root.dataset.route || "/"} />
    <Analytics />
  </>,
);
