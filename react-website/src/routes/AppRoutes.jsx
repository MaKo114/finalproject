import { Routes, Route } from "react-router-dom";

import AdminLogin from "../pages/admin/AdminLogin";
import ShopLogin from "../pages/shop/ShopLogin";
import KitchenQueue from "../pages/shop/KitchenQueue";
import ReadyPickup from "../pages/shop/ReadyPickup";
import Unclaimed from "../pages/shop/Unclaimed";


function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<AdminLogin />} />
      <Route path="/shop/login" element={<ShopLogin />} />
      <Route path="/shop/kitchen" element={<KitchenQueue />} />
      <Route path="/shop/pickup" element={<ReadyPickup />} />
      <Route path="/shop/unclaimed" element={<Unclaimed />} />
    </Routes>
  );
}

export default AppRoutes;