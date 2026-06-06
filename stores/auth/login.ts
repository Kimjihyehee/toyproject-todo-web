import { ref } from "vue";
import { defineStore } from "pinia";
export const useLoginStore = defineStore("useLoginStore", () => {
  const email = ref("");
  const password = ref("");
  return { email, password };
});
