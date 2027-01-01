import { Routes, Route } from "react-router-dom";

import AdminLogin from "../pages/admin/AdminLogin";
import ShopLogin from "../pages/shop/ShopLogin";
import KitchenQueue from "../pages/shop/KitchenQueue";
import ReadyPickup from "../pages/shop/ReadyPickup";
import Unclaimed from "../pages/shop/Unclaimed";
import MenuToggle from "../pages/shop/MenuToggle";
import OrderHistory from "../pages/shop/OrderHistory";
import OwnerDashboard from "../pages/shop/OwnerDashboard";
import OwnerMenu from "../pages/shop/OwnerMenu";
import OwnerMenuEditor from "../pages/shop/OwnerMenuEditor";
import OwnerOptionGroups from "../pages/shop/OwnerOptionGroups";


function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<AdminLogin />} />
      <Route path="/shop/login" element={<ShopLogin />} />
      <Route path="/shop/kitchen" element={<KitchenQueue />} />
      <Route path="/shop/pickup" element={<ReadyPickup />} />
      <Route path="/shop/unclaimed" element={<Unclaimed />} />
      <Route path="/shop/menu" element={<MenuToggle />} />
      <Route path="/shop/history" element={<OrderHistory />} />
      <Route path="/shop/owner/dashboard" element={<OwnerDashboard />} />
      <Route path="/shop/owner/menu" element={<OwnerMenu />} />
      <Route path="/shop/owner/menu/new" element={<OwnerMenuEditor />} />
      <Route path="/shop/owner/menu/option-groups" element={<OwnerOptionGroups />} />
      <Route path="/shop/owner/menu/:id" element={<OwnerMenuEditor />} />
    </Routes>
  );
}

export default AppRoutes;