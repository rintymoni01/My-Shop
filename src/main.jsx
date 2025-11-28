
import './index.css'
import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import App from './App';
import Home from './Home/Home';
import About from './Pages/About/About';
import Contact from './Pages/Contact/Contact';
import Shop from './Pages/Shop/Shop';

const router = createBrowserRouter([
  {
    path: "/",
    element: <App/>,
     children:[
{
  path: "/",
    element: <Home></Home>,
},
{
  path: "/about",
    element: <About></About>,
},
{
  path: "/shop",
    element: <Shop></Shop>,
},
{
  path: "/contact",
    element: <Contact></Contact>,
}

     ]
  },
]);

const root = document.getElementById("root");

ReactDOM.createRoot(root).render(
  <RouterProvider router={router} />,
);
