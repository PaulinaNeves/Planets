import ReactDOM from "react-dom/client";
import {createBrowserRouter,  RouterProvider } from "react-router-dom";
import { StrictMode } from "react";
import "./index.css";

import Home from "./pages/Home";
import Planets from "./pages/Planets";
import PlanetsDetails from "./pages/PlanetsDetails";
import NotFound from "./pages/NotFound";

const router = createBrowserRouter([
  {
    path: "/", 
    element:<Home />,
  },
  {
    path: "/Planets", 
    element: <Planets />,
  },
  {
    path: "/PlanetsDetails", 
    element: <PlanetsDetails />,
  },
  {
    path: "*", 
    element: <NotFound />,
  },
])


ReactDOM.createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
); 