import ReactDOM from "react-dom/client";
import {createBrowserRouter,  RouterProvider } from "react-router-dom";
import { StrictMode } from "react";
import "./index.css";

import Home from "./pages/Home";
import Mercury from "./pages/Mercury";
import Planets from "./pages/Planets";
import NotFound from "./pages/NotFound";
import Venus from "./pages/Venus";
import Earth from "./pages/Earth";
import Mars from "./pages/Mars";


const router = createBrowserRouter([
  {
    path: "/", 
    element:<Home />,
  },
    {
    path: "/Mercury", 
    element: <Mercury />,
  },
  {
    path: "/Venus", 
    element: <Venus />,
  },
  {
    path: "/Earth", 
    element: <Earth />,
  },

  {
    path: "/Mars", 
    element: <Mars />,
  },
  {
    path: "/Planets", 
    element: <Planets />,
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