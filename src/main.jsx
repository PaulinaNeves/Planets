import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { StrictMode } from "react";
import "./index.css";

import Home from "./pages/Home";
import Mercury from "./pages/Mercury";
import Quiz from "./pages/Quiz";
import NotFound from "./pages/NotFound";
import Venus from "./pages/Venus";
import Earth from "./pages/Earth";
import Mars from "./pages/Mars";
import Jupter from "./pages/Jupter";
import Saturn from "./pages/Saturn";
import Uranus from "./pages/Uranus";
import Neptune from "./pages/Nepture";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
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
    path: "/Jupter",
    element: <Jupter />,
  },
   {
    path: "/Saturn",
    element: <Saturn />,
  },
   {
    path: "/Uranus",
    element: <Uranus />,
  },
   {
    path: "/Neptune",
    element: <Neptune />,
  },
  {
    path: "/Quiz",
    element: <Quiz />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
