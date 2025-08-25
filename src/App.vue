<script setup>
import DefaultLayout from './layouts/DefaultLayout.vue';
import HomeView from './views/HomeView.vue';
import { RouterLink, RouterView } from 'vue-router';
</script>

<template>
  <DefaultLayout>
    <RouterView />
  </DefaultLayout>
</template>

<style>
body {
  /* 데스크탑 기준 */
  min-width: 992px;
  background-color: #f2f2f2;
  
  box-sizing: border-box;
}
</style>
