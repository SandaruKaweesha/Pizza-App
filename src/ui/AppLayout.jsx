import Header from "./Header";
import CartOverview from "../features/cart/CartOverview";
import { Outlet } from "react-router-dom";

function AppLayout() {
  return (
    <>
      <Header />; 
      <main>
        {/* Content of the body */}
        <Outlet />
      </main>
      <CartOverview />
    </>
  );
}

export default AppLayout;
