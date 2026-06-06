<template>
  <first-component>
    <template #slot1>
      <div>
        <div>email: <input type="text" v-model="email" /></div>
        <div>password: <input type="password" v-model="password" /></div>
      </div>
    </template>
  </first-component>
</template>

<script setup lang="ts">
import { useLoginStore } from "@/stores/auth/login";
import { storeToRefs } from "pinia";
const loginStore = useLoginStore();
const { email, password } = storeToRefs(loginStore);
email.value = "gg@gg.com";
password.value = "gg1234";
</script>
