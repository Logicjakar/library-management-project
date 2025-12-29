
import './index.css'

import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Root from './Loyout/Root.jsx';
import Home from './Page/Home/Home.jsx';
import About from './Page/About/About.jsx';
import Library from './Page/Library/Library.jsx';
import BookShop from './Page/BookShop/BookShop.jsx';
import Contact from './Page/Contact/Contact.jsx';
import Books from './Page/Books/Books.jsx';
import Hero from './Page/Home/HomeComponents/Hero.jsx';
import SingleProductPage from './Components/SharedComponents/SingleProductPage.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root></Root>,

    children: [

       {index: true, element: <Home></Home>},
      { path: "About", element: <About></About> },
      { path: "Library", element: <Library></Library> },
      { path: "BookShop", element: <BookShop></BookShop> },
      { path: "Contact", element: <Contact></Contact> },
      { path: "Books", element: <Books></Books> },
      


    ],
  },


]);

const root = document.getElementById("root");

ReactDOM.createRoot(root).render(
  <RouterProvider router={router} />,
);

