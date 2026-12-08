<template>
  <div>hello</div>
  <router-link to="/about">About</router-link>
  <BigBtn />
</template>
<script lang="ts" setup>
definePage({
  path: "/",
  meta: {
    title: "Home",
  },
});
</script>
<style scoped lang="scss"></style>
