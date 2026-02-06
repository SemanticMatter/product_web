import React from "react";
import { createRoot } from "react-dom/client";
import RootLayout from "./app/layout";
import Home from "./app/page";
import "./app/globals.css";

const root = createRoot(document.getElementById("root")!);
root.render(
  <React.StrictMode>
    <RootLayout>
      <Home />
    </RootLayout>
  </React.StrictMode>
);
