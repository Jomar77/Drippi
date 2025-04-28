import * as React from "react";
import * as ReactDOM from "react-dom/client";
import {
  createBrowserRouter,
  RouterProvider,
  createRoutesFromElements,
  Route,
} from "react-router-dom";
import Errorpage from "./Error-page.jsx";
import Layout from "./Routes/Layout.jsx";

import "../src/App.css";

import Root from "./Routes/Root.jsx";

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<Root />} errorElement={<Errorpage />}>
      <Route path="*" element={<Errorpage />} />
      <Route index element={<Layout />} />
    </Route>
  )
);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
