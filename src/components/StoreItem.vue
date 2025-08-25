<script setup>
const props = defineProps({
  title: String,
  price: Number,
  image: String,
})

const getImageUrl = (path) => new URL(`../assets/images/tops/${path}.jpg`, import.meta.url).href

</script>
<template>
  <div class="item">
    <div class="image-wrapper">
      <img :src="getImageUrl(props.image)" :alt="props.title"></img>
    </div>
    <p class="item-title">{{ props.title }}</p>
    <p class="item-price">{{ props.price }}원</p>
  </div>
</template>

<style scoped>
.item {
  width: 261px;
  height: 320px;

  display: flex;
  flex-direction: column;
}

.image-wrapper {
  margin-bottom: 10px;
}

img {
  width: 261px;
  height: 250px;
  object-fit: cover;
}

.item-title {
  font-size: 18px;
  font-weight: bold;

  margin-bottom: 8px;
}

.item-price {
  font-size: 18px;
}
</style>