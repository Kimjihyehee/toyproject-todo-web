<template>
  <div class="flex min-h-screen flex-col bg-gray-50">
    <header class="border-b bg-white">
      <div
        class="mx-auto max-w-5xl px-4 py-3 font-semibold"
        @click="gotoHomePage"
      >
        Todo
      </div>
    </header>
    <main class="flex-1">
      <slot />
    </main>
  </div>
</template>
<script setup lang="ts">
import { useRouter } from "vue-router";
const router = useRouter();
const gotoHomePage = () => {
  router.push("/");
};
</script>
