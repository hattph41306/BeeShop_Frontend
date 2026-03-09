<script setup>
import { ref, onMounted } from "vue"
import axios from "axios"
import { useRoute } from "vue-router"

const route = useRoute()

const product = ref({})
const image = ref("")
const qty = ref(1)

const formatPrice = (price)=>{
  return new Intl.NumberFormat("vi-VN").format(price) + " ₫"
}

const getProductDetail = (id)=>{
  return axios.get(`http://localhost:8080/api/admin/product-detail?id=${id}`)
}

const getProducts = ()=>{
  return axios.get("http://localhost:8080/api/admin/san-pham")
}

onMounted(async()=>{

  const id = route.params.id

  const detailRes = await getProductDetail(id)
  const productRes = await getProducts()

  product.value = detailRes.data.data[0]

  const p = productRes.data.data.find(
    item => item.name === product.value.productName
  )

  if(p){
    image.value = p.image
  }

})

const increase=()=> qty.value++

const decrease=()=>{
  if(qty.value>1) qty.value--
}

const addCart=()=>{
  alert("Đã thêm vào giỏ")
}
</script>

<template>

<div class="container mt-5" v-if="product">

<div class="row">

<!-- ảnh sản phẩm -->

<div class="col-md-5">

<img
v-if="image"
:src="`http://localhost:8080/images/products/${image}`"
class="img-fluid product-img"
>

</div>

<!-- thông tin -->

<div class="col-md-7">

<h2 class="fw-bold mb-3">
{{product.name}}
</h2>

<h3 class="text-danger mb-3">
{{formatPrice(product.salePrice)}}
</h3>

<p class="text-muted mb-4">
{{product.description}}
</p>

<!-- size -->

<div class="mb-3">

<b>Size:</b>

<span class="badge bg-secondary ms-2">
{{product.sizeName}}
</span>

</div>

<!-- color -->

<div class="mb-3">

<b>Màu:</b>

<span class="badge bg-dark ms-2">
{{product.colorName}}
</span>

</div>

<!-- số lượng -->

<div class="mb-4">

<b>Số lượng:</b>

<div class="d-flex align-items-center mt-2">

<button
class="btn btn-outline-secondary"
@click="decrease"
>
-
</button>

<input
type="text"
v-model="qty"
class="form-control text-center mx-2"
style="width:60px"
/>

<button
class="btn btn-outline-secondary"
@click="increase"
>
+
</button>

</div>

</div>

<!-- button -->

<button
class="btn btn-warning btn-lg me-3"
@click="addCart"
>
🛒 Thêm vào giỏ
</button>

<button class="btn btn-danger btn-lg">
Mua ngay
</button>

</div>

</div>

</div>

</template>

<style scoped>

.product-img{
border-radius:10px;
box-shadow:0 5px 15px rgba(0,0,0,0.2);
}

.badge{
font-size:14px;
padding:8px 12px;
}

</style>