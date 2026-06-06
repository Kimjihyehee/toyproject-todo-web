<template>
  <div>
    <h1 class="mb-4 text-xl font-semibold">달력</h1>
    <ClientOnly>
      <FullCalendar class="calendar" :options="calendarOptions" />
      <template #fallback>
        <div class="flex h-96 items-center justify-center text-gray-400">
          달력 로딩 중...
        </div>
      </template>
    </ClientOnly>
  </div>
</template>

<script setup lang="ts">
import FullCalendar from "@fullcalendar/vue3";
import dayGridPlugin from "@fullcalendar/daygrid";
import koLocale from "@fullcalendar/core/locales/ko";
import type { CalendarOptions } from "@fullcalendar/core";

const calendarOptions: CalendarOptions = {
  plugins: [dayGridPlugin],
  initialView: "dayGridMonth",
  locale: koLocale,
  headerToolbar: {
    left: "prev,next today",
    center: "title",
    right: "",
  },
  events: [{ title: "샘플 일정", date: "2026-06-06" }],
  height: "auto",
};
</script>

<style scoped>
.calendar :deep(.fc) {
  --fc-border-color: #e5e7eb;
  --fc-button-bg-color: #ffffff;
  --fc-button-border-color: #d1d5db;
  --fc-button-text-color: #374151;
  --fc-button-hover-bg-color: #f9fafb;
  --fc-button-hover-border-color: #9ca3af;
  --fc-button-active-bg-color: #f3f4f6;
  --fc-button-active-border-color: #6b7280;
  --fc-today-bg-color: #eff6ff;
}
</style>
