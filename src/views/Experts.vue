<script setup>
import { onMounted } from 'vue';

onMounted(() => {
  document.title = 'HTML5 Boilerplate';
  const script = document.createElement('script');
  script.src = 'scripts.js';
  document.body.appendChild(script);
});
</script>

<template>
  <h1>Page Title</h1>
</template>

<style src="./styles.css"></style>