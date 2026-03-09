<script setup>
import {cart} from "@/data/cart"

const order = {
name:"",
phone:"",
address:""
}

const submitOrder=()=>{

alert("Đặt hàng thành công")

cart.value=[]

}
</script>

<template>

<div class="container mt-4">

<h2>Thanh toán</h2>

<div class="mb-3">
<label>Tên</label>
<input v-model="order.name" class="form-control">
</div>

<div class="mb-3">
<label>SĐT</label>
<input v-model="order.phone" class="form-control">
</div>

<div class="mb-3">
<label>Địa chỉ</label>
<textarea v-model="order.address" class="form-control"></textarea>
</div>

<button
class="btn btn-primary"
@click="submitOrder"
>
Đặt hàng
</button>

</div>

</template>