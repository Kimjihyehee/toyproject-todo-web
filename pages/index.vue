<template>
  <div class="flex min-h-full">
    <aside class="w-52 shrink-0 border-r border-gray-200 bg-white">
      <TreeView />
    </aside>
    <section class="min-w-0 flex-1 bg-gray-50 p-4">
      <CalendarHome />
    </section>
  </div>
</template>
<script setup lang="ts">
import TreeView from "@/components/sidebar/treeView.vue";
import CalendarHome from "@/components/calendar/home.vue";
</script>
