import router from '@/router/index'
import { generatorRoutes,noFoundRoute } from './generatorRoutes';
import { RouteRecordRaw } from 'vue-router';
// import { useMainStore } from '@/store/index'
const whiteList = ['/login']

// const store = useMainStore()

let hasRoles = true;
router.beforeEach((to, form, next) => {
  console.log(sessionStorage.getItem('user'), 'user')
  console.log(router.getRoutes());
  // let routes:any = await generatorRoutes()
  if (hasRoles) {
    generatorRoutes().then((routes:any)=>{
      sessionStorage.setItem('menu', JSON.stringify(routes))
      routes.forEach((el: RouteRecordRaw) => {
        router.addRoute(el)
      });
      next({ ...to, replace: true })
    })
    hasRoles = false
  }else {
    next()
  }
})
