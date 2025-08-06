import { RouteRecordRaw } from "vue-router"

declare type BackRoute =  {
  path:string,
  name:string,
  redirect?:string,
  component?:never|undefined,
  children?:RouteRecordRaw[],
  meta?:{
    title:string
  }
}