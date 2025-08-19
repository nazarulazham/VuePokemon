import { createRouter, createWebHistory } from 'vue-router'

import PokemonList from '../pages/PokemonList.vue'
import PokemonDetail from '../pages/PokemonDetail.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'Home', component: PokemonList },
    { path: '/pokemon/:name', name: 'PokemonDetail', component: PokemonDetail }
  ],
})

export default router
