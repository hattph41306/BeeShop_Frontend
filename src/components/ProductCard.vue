<script setup>

const props = defineProps({
  product:Object
})

const formatPrice=(price)=>{
return new Intl.NumberFormat("vi-VN").format(price)+" ₫"
}

</script>

<template>

<div class="card product-card h-100">

<img
:src="`/images/products/${product.image}`"
class="card-img-top"
style="height:200px;object-fit:cover"
@error="$event.target.src='/images/no-image.png'"
/>

<div class="card-body text-center">

<h6>{{product.name}}</h6>

<p class="price">
{{formatPrice(product.salePrice)}}
</p>

<router-link
:to="`/product/${product.id}`"
class="btn btn-primary btn-sm"
>
Chi tiết
</router-link>

</div>

</div>

</template>

<style scoped>

.product-card{
transition:.3s
}

.product-card:hover{
transform:translateY(-6px);
box-shadow:0 8px 20px rgba(0,0,0,.2)
}

.price{
color:#e53935;
font-weight:bold
}

</style>