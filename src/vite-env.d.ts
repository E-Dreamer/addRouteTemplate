/// <reference types="vite/client" />
/// <reference types="vue-router/dist/vue-router" />

declare module "*.vue" {
  import { ComponentOptions } from "vue";
  const componentOptions: ComponentOptions;
  export default componentOptions;
}
