<script setup>
  import { RouterLink } from 'vue-router';
</script>
<template>
  <header>
    <div></div>
    <div class="header__title">
      <RouterLink to="/">Juicehan Shop</RouterLink>
    </div>
    <div class="header__icon-wrapper">
      <span class="material-symbols-outlined">
        search
      </span>
      <span class="material-symbols-outlined">
        account_circle
      </span>
      <span class="material-symbols-outlined">
        shopping_bag
      </span>
    </div>
  </header>
</template>

<style scoped>
header {
  width: calc(100% - 160px);
  height: 100px;
  padding: 0 80px;

  display: flex;
  justify-content: space-between;
  align-items: center;

  background-color: #f9f9f9;
  border-bottom: 1px solid #0d0d0d;
}

.header__title {
  width: 300px;
  
  text-align: center;
  font-size: 40px;
  font-weight: bold;
}

.header__title a {
  text-decoration: none;
  color: #d90416;
}

header div:nth-child(1) {
  flex-basis: 200px;
}

header div:nth-child(3) {
  flex-basis: 200px;
}

.header__icon-wrapper {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;

  color: #272c3b;
}

.header__icon-wrapper span {
  font-size: 48px;
}
</style>