<template>
<div class="d-flex">

  <div class="bg-dark text-white p-3" style="width:250px; min-height:100vh">
    <h4 class="mb-4">ADMIN PANEL</h4>

    <ul class="nav flex-column">
      <li class="nav-item">
        <router-link class="nav-link text-white" to="/admin">Dashboard</router-link>
      </li>

      <li class="nav-item">
        <router-link class="nav-link text-white" to="/admin/products">Products</router-link>
      </li>

      <li class="nav-item">
        <router-link class="nav-link text-white" to="/admin/users">Users</router-link>
      </li>

      <li class="nav-item">
        <router-link class="nav-link text-white" to="/admin/orders">Orders</router-link>
      </li>

      <li class="nav-item">
        <router-link class="nav-link text-white" to="/admin/history">Order History</router-link>
      </li>
    </ul>
  </div>

  <div class="flex-grow-1 p-4">
    <router-view/>
  </div>

</div>
</template>