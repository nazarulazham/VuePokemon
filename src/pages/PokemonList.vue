<template>
  <div class="container py-4">
    <SearchBar @update-search="search = $event" />

    <Loader v-if="store.loading" />

    <div v-else class="row g-3">
      <div v-for="p in filteredPokemons" :key="p.name" class="col-6 col-md-4 col-lg-3">
        <PokemonCard :pokemon="p" />
      </div>
    </div>
  </div>
</template>

<script>
import { usePokemonStore } from '../stores/pokemonStore'
import { onMounted, ref, computed } from 'vue'
import PokemonCard from '../components/PokemonCard.vue'
import SearchBar from '../components/SearchBar.vue'
import Loader from '../components/Loader.vue'

export default {
  components: { PokemonCard, SearchBar, Loader },
  setup() {
    const store = usePokemonStore()
    const search = ref('')

    onMounted(() => {
      if (!store.pokemons.length) store.fetchPokemons()
    })

    const filteredPokemons = computed(() =>
      store.pokemons.filter(p => p.name.toLowerCase().includes(search.value.toLowerCase()))
    )

    return { store, search, filteredPokemons }
  }
}
</script>
