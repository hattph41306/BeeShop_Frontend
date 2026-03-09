<script setup>
import {cart} from "@/data/cart"

const total = ()=>{
return cart.value.reduce((t,i)=>t+i.salePrice*i.qty,0)
}

const formatPrice=(price)=>{
 return new Intl.NumberFormat('vi-VN').format(price)+" đ"
}
</script>

<template>

<div class="container mt-4">

<h2>Giỏ hàng</h2>

<table class="table">

<thead>
<tr>
<th>Sản phẩm</th>
<th>Giá</th>
<th>Số lượng</th>
<th>Tổng</th>
</tr>
</thead>

<tbody>

<tr v-for="item in cart" :key="item.id">

<td>{{item.name}}</td>

<td>{{formatPrice(item.salePrice)}}</td>

<td>{{item.qty}}</td>

<td>{{formatPrice(item.salePrice*item.qty)}}</td>

</tr>

</tbody>

</table>

<h4 class="text-end text-danger">
Tổng tiền: {{formatPrice(total())}}
</h4>

<router-link
to="/checkout"
class="btn btn-success"
>
Thanh toán
</router-link>

</div>

</template>