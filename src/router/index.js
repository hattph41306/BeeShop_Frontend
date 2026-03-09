import { createRouter, createWebHistory } from "vue-router"

// USER
import Home from "../pages/user/HomeView.vue"
import Products from "../pages/user/ProductView.vue"
import ProductDetail from "../pages/user/ProductDetail.vue"
import Cart from "../pages/user/CartView.vue"
import Checkout from "../pages/user/Checkout.vue"

// // ADMIN
// import AdminLayout from "../layouts/AdminLayout.vue"
// import Dashboard from "../pages/admin/Dashboard.vue"
// import ProductManage from "../pages/admin/ProductManage.vue"
// import UserManage from "../pages/admin/UserManage.vue"
// import OrderManage from "../pages/admin/OrderManage.vue"

const routes = [
  // USER
  { path: "/", component: Home },
  { path: "/products", component: Products },
  { path: "/product/:id", component: ProductDetail },
  { path: "/cart", component: Cart },
  { path: "/checkout", component: Checkout },

//   // ADMIN
//   {
//     path: "/admin",
//     component: AdminLayout,
//     children: [
//       { path: "", component: Dashboard },
//       { path: "products", component: ProductManage },
//       { path: "users", component: UserManage },
//       { path: "orders", component: OrderManage }
//         ]
//   }
 ]

export default createRouter({
  history: createWebHistory(),
  routes
})