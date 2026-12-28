import { Routes, Route } from "react-router-dom";
import AdminLogin from "../pages/admin/AdminLogin";
import AdminUsersManage from "../pages/admin/AdminUsersManage";
import AdminRestaurantsManage from "../pages/admin/AdminRestaurantsManage";
import AdminCategoriesManage from "../pages/admin/AdminCategoriesManage";
import AdminFoodCourtsManage from "../pages/admin/AdminFoodCourtsManage";

function AppRoutes() {
  return (
    <Routes>
        <Route path="admin/login" element={<AdminLogin/>} />
        <Route path="admin/users" element={<AdminUsersManage/>} />
        <Route path="admin/restaurants" element={<AdminRestaurantsManage/>} />
        <Route path="admin/categories" element={<AdminCategoriesManage/>} />
        <Route path="admin/food-courts" element={<AdminFoodCourtsManage/>} />
        {/* <Route path="*" element={<Navigate to="/" />} /> */}
    </Routes>
  );
}

export default AppRoutes;