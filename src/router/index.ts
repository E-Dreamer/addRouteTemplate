import { createRouter, createWebHashHistory, createWebHistory } from 'vue-router'

import { baseRoutes } from './generatorRoutes'
import { App } from 'vue';

const router = createRouter({
  history: createWebHistory(),
  routes: baseRoutes,
})

export function setupRouter(app: App) {
  // createRouterGuards(router, routes)
  app.use(router)
}
export default router;