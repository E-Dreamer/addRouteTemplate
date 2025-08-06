import { RouteComponent, RouteRecordRaw } from 'vue-router'
import { BackRoute } from '../../typings'

export const noFoundRoute: RouteRecordRaw = {
  path: '/:pathMatch(.*)*',
  name: 'noFound',
  redirect: '/404'
}

export const baseRoutes: RouteRecordRaw[] = [
  {
    path: '/',
    redirect: '/home'
  },
  {
    path: '/home',
    name: '首页',
    component: () => import('@/views/home.vue')
  },
  {
    path: '/404',
    name: '404',
    component: () => import('@/views/404.vue')
  },
  // noFoundRoute
]
// 假数据
const data: BackRoute[] = [
  {
    name: 'list',
    path: '/list',
    meta: {
      title: 'list页面'
    }
  },
  {
    name: 'active',
    path: '/active',
    meta: {
      title: 'active页面'
    }
  }
]
const pages = import.meta.glob('../views/**/*.vue')

/**
 * @decorator 根据文件名称 生成component 引入的组件
 * @param name
 */
const resolveComponent = (name: string) => {
  const importPage = pages[`../views/${name}.vue`]
  // console.log('importPage: ', importPage);
  if (!importPage) {
    throw new Error(`Unknown page ${name}. Is it located under Pages with a .vue extension?`);
  }
  return importPage
  // return importPage().then((res:any) => res.default);
}
export const generatorRoutes = () => {
  console.log('进来？？？？加载动态路由');
  return new Promise((resolve) => {
    setTimeout(() => {
      let result: RouteRecordRaw[] = data.map(i => {
        return {
          ...i,
          component: resolveComponent(i.name)
        }
      })
      result.push(noFoundRoute);
      resolve(result)
    }, 1500);
  })
}