<script setup>
import StoreItem from '@/components/StoreItem.vue';
import { topItems } from '@/utils/tops';

</script>
<template>
  <div class="container">
    <StoreItem v-for="item in topItems" :key="item.title" :title="item.title" :price="item.price" :image="item.image" />
  </div>
</template>
<style scoped>
.container {
  width: 100%;
  max-width: 1500px;
  padding: 45px 82px;

  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 41px 24px;
}
</style>