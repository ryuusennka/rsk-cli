<template>
  <NotFound />
</template>

<script setup lang="ts">
import NotFound from "@/components/NotFound/NotFound.vue";
definePage({
  name: "not-found",
  meta: {
    title: "404 Not Found！",
  },
});
</script>
