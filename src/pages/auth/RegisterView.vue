<script setup>
import { ref } from "vue"
import { useRouter } from "vue-router"

const router = useRouter()

const name = ref("")
const email = ref("")
const password = ref("")

const register = () => {

  const users = JSON.parse(localStorage.getItem("users")) || []

  const newUser = {
    name: name.value,
    email: email.value,
    password: password.value,
    role: "user"
  }

  users.push(newUser)

  localStorage.setItem("users", JSON.stringify(users))

  alert("Đăng ký thành công")

  router.push("/login")
}
</script>

<template>

<div class="container mt-5" style="max-width:400px">

<h3>Register</h3>

<input v-model="name" class="form-control mb-2" placeholder="Name">

<input v-model="email" class="form-control mb-2" placeholder="Email">

<input v-model="password" type="password" class="form-control mb-2" placeholder="Password">

<button class="btn btn-success w-100" @click="register">
Register
</button>

</div>

</template>