import { baseRoutes } from '@/router/generatorRoutes';
import { filterAsyncRoute } from '@/router/importRouteCom';
import { defineStore } from 'pinia'
// 假数据
const data = [
  {
    name: 'list页面',
    path: '/list',
    meta: {
      title: 'list页面'
    }
  },
  {
    name: 'active页面',
    path: '/active',
    meta: {
      title: 'active页面'
    }
  }
]


export const useMainStore = defineStore('main', {
  state: () => ({
    addRoutes: [],
    menu: [] as string[]
  }),
  actions: {
    GenerateRoutes() {
      return new Promise(resolve => {
        // 向后端发送请求
        setTimeout(() => {
          let accessedRoutes = filterAsyncRoute(data)
          accessedRoutes = baseRoutes.concat(accessedRoutes)
        }, 1500);
      })
    },
    getMenu(name: string[]) {
      this.menu = name;
    }
  }
})

