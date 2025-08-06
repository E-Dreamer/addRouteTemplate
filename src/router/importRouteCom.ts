// import 'vite/dynamic-import-polyfill';

export function filterAsyncRoute(map: any) {
  return map.filter((route: { component: string; path: string; children: string | any[]; }) => {
    if (route.component == 'Layout') {
      // route.component = () => import('./layouts/BlankIndex.vue')
    } else {
      route.path = `${route.path}`
      route.component = resolveComponent(route.component)
    }
    if (route.children && route.children.length > 0) {
      route.children = filterAsyncRoute(route.children)
    }
    return true;
  })
}

const pages = import.meta.glob('@/views/**/*.vue')
console.log(pages);


const resolveComponent = (name: string) => {
  const importPage = pages[`@/views/${name}.vue`]
  if (!importPage) {
    throw new Error(`Unknown page ${name}. Is it located under Pages with a .vue extension?`);
  }
   return importPage.default
  // return importPage().then(res => res.default);
}