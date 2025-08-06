<template>
  <div>
    404页面
    <button @click="goHome">回到首页</button>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router';

const router = useRouter()
function goHome(){
  router.push({path:'/'})
}
</script>

<style scoped>

</style>