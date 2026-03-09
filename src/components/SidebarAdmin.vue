<template>

<div class="bg-dark text-white p-3 vh-100" style="width:250px">

<h4 class="mb-4">BeeShop Admin</h4>

<ul class="nav flex-column">

<li class="nav-item mb-2">
<router-link class="nav-link text-white" to="/admin">
Dashboard
</router-link>
</li>

<li class="nav-item mb-2">
<router-link class="nav-link text-white" to="/admin/products">
Products
</router-link>
</li>

<li class="nav-item mb-2">
<router-link class="nav-link text-white" to="/admin/orders">
Orders
</router-link>
</li>

<li class="nav-item">
<router-link class="nav-link text-white" to="/admin/users">
Users
</router-link>
</li>

</ul>

</div>

</template>