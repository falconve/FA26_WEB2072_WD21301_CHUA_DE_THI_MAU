import ProductAdd from '@/components/ProductAdd.vue'
import ProductEdit from '@/components/ProductEdit.vue'
import ProductList from '@/components/ProductList.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: ProductList,
    },
    {
      path: '/them-sp',
      component: ProductAdd,
    },
    {
      path: '/sua-sp/:id',
      component: ProductEdit,
    },
  ],
})

export default router
