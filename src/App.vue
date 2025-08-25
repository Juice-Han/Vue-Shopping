<script setup>
import DefaultLayout from './layouts/DefaultLayout.vue';
import { RouterLink, RouterView } from 'vue-router';
</script>

<template>
  <DefaultLayout>
    <RouterView />
  </DefaultLayout>
</template>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  text-decoration: none;
  color: inherit;
  list-style: none;
}

body {
  /* 데스크탑 기준 */
  min-width: 992px;
  background-color: #f2f2f2;
  font-family: 'Inter', sans-serif;
}
</style>
