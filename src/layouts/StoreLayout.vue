<script setup>
import { RouterView, RouterLink } from 'vue-router';
</script>
<template>
  <div class="navbar">
    <RouterLink to="/store/tops">상의</RouterLink>
    <RouterLink to="/store/bottoms">하의</RouterLink>
    <RouterLink to="/store/accessories">악세서리</RouterLink>
  </div>
  <div class="main">
    <RouterView />
  </div>
</template>

<style scoped>
.navbar {
  width: 100%;
  height: 65px;

  display: flex;
  justify-content: center;
  align-items: center;
  gap: 90px;
  
  text-align: center;
  border-bottom: 1px solid #0d0d0d;
  font-weight: bold;
  font-size: 20px;
  background-color: #f9f9f9;
}

.navbar a {
  text-decoration: none;
  color: #272c3b;
}

.main {
  display: flex;
  justify-content: center;
}
</style>