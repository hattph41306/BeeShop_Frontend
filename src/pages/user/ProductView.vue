<script setup>
import { ref, onMounted } from "vue"
import axios from "axios"

const products = ref([])

const formatPrice = (price)=>{
  return new Intl.NumberFormat('vi-VN').format(price) + " ₫"
}

onMounted(async ()=>{
  const res = await axios.get("http://localhost:8080/api/admin/san-pham")
  products.value = res.data.data
})
</script>

<template>

<div class="container mt-4">

<h2 class="mb-4 fw-bold">Sản phẩm</h2>

<div class="row">

<div
class="col-lg-3 col-md-4 col-sm-6 mb-4"
v-for="p in products"
:key="p.id"
>

<div class="card product-card h-100">

<img
:src="`/images/products/${p.image || p.hinhAnh}`"
class="card-img-top"
style="height:220px;object-fit:cover"
@error="$event.target.src='/images/no-image.png'"
/>
<div class="card-body text-center">

<h6 class="product-name">
{{p.name}}
</h6>

<p class="price">
{{ formatPrice(p.price) }}
</p>

<router-link
:to="`/product/${p.id}`"
class="btn btn-primary btn-sm"
>
Chi tiết
</router-link>

</div>

</div>

</div>

</div>

</div>

</template>

<style scoped>

.product-card{
transition: all 0.3s;
border-radius:10px;
}

.product-card:hover{
transform: translateY(-6px);
box-shadow:0 8px 20px rgba(0,0,0,0.15);
}

.product-name{
font-weight:600;
min-height:40px;
}

.price{
color:#e53935;
font-weight:bold;
font-size:18px;
}
.card-img-top{
border-top-left-radius:10px;
border-top-right-radius:10px;
}

.product-name{
font-weight:600;
min-height:42px;
font-size:15px;
}

</style>