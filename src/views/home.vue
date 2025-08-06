<template>
  <div>
    首页
    <button v-for="(item, index) in menu" :key='index' @click="goTo(item)">{{ item?.meta?.title || '' }}</button>
    <button @click="goTo({path:'/first'})">取一个路由不存在的页面</button>
  </div>
</template>

<script setup lang="ts">
import {  useRouter } from 'vue-router';

// import { storeToRefs } from 'pinia'
// import { useMainStore } from '@/store/index';
// const store = useMainStore()

// const { menu } = storeToRefs(store)

let menu = sessionStorage.getItem('menu')
if (menu) {
  menu = JSON.parse(menu).filter(i=> i.name !=='noFound')
}
const router = useRouter()
function goTo(item: { path: string; }) {
  console.log(item,'item');
  router.push({ path: item.path })
}

</script>

<style scoped lang="less"></style>