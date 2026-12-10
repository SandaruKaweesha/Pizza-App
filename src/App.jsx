import { createBrowserRouter, RouterProvider } from "react-router-dom";

import Menu,{loader as menuLoader} from "./features/menu/Menu.jsx";
import Home from "./ui/Home.jsx";
import Cart from "./features/cart/Cart.jsx";
import CreateOrder from "./features/order/CreateOrder.jsx";
import Order from "./features/order/Order.jsx";
import AppLayout from "./ui/AppLayout.jsx";
import Error from "./ui/Error.jsx";

// When we are working the data featching we have to use the this Router
const router = createBrowserRouter([
  {
    element: <AppLayout />,
    errorElement: <Error/>,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        // All the things happen in the menu page
        path: "/menu",
        element: <Menu />,
        loader: menuLoader, 
        errorElement: <Error/>,
      },
      {
        path: "/cart",
        element: <Cart />,
      },
      {
        path: "/order/new",
        element: <CreateOrder />,
      },
      {
        path: "/order/:id",
        element: <Order />,
      },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
