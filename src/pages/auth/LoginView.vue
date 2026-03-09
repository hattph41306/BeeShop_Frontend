<script setup>
import { ref } from "vue"
import { useRouter } from "vue-router"

const router = useRouter()

const email = ref("")
const password = ref("")

const login = () => {

  const users = JSON.parse(localStorage.getItem("users")) || []

  const user = users.find(
    u => u.email === email.value && u.password === password.value
  )

  if(!user){
    alert("Sai tài khoản hoặc mật khẩu")
    return
  }

  // lưu user
  localStorage.setItem("user", JSON.stringify(user))

  // chuyển trang theo role
  if(user.role === "admin"){
    router.push("/admin/dashboard")
  }else{
    router.push("/")
  }

}
</script>

<template>

<div class="container mt-5" style="max-width:400px">

<h2>Login</h2>

<input v-model="email" class="form-control mb-2" placeholder="Email">

<input v-model="password" type="password" class="form-control mb-2" placeholder="Password">

<button class="btn btn-success" @click="login">
Login
</button>

<p class="mt-3">
Chưa có tài khoản?
<router-link to="/register">Đăng ký</router-link>
</p>

</div>

</template>