import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { CreateBrowserRouter, RouterProvider } from "react-router-dom";
import App from "./App.jsx";
import "../src/App.css";

import Root from "./Routes/Root.jsx";

const router = CreateBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<Root />} errorElement={<ErrorPage />}>
      <Route path="*" element={<ErrorPage />} />
      <Route index element={<Layout />} />
    </Route>
  )
);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
