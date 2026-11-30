import { useState } from "react";
import "./App.css";
import Header from "./components/Header";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Template from "./components/Template";
import CartProducts from "./components/CartProducts";
import Context from "./components/Context";
import data from "./data/data.json"

function App() {
  const [count, setCount] = useState(0);

  const router = createBrowserRouter([
    {
      path: "/",
      element: <Template />
    },
    {
      path: "/cart",
      element: <CartProducts />
    },
  ]);

  return (
    <Context.Provider value={data}>
      <RouterProvider router={router} />
    </Context.Provider>
  );
}

export default App;
