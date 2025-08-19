<template>
  <div class="container py-4" v-if="pokemon">
    <div class="row">
      <div class="col-md-4 text-center">
        <img :src="pokemon.image" class="img-fluid mb-3" />
      </div>
      <div class="col-md-8">
        <h2 class="text-capitalize">{{ pokemon.name }}</h2>
        <p>Height: {{ pokemon.height }}</p>
        <p>Weight: {{ pokemon.weight }}</p>
        <p>Types: {{ pokemon.types.join(', ') }}</p>

        <h5>Edit Info</h5>
        <form @submit.prevent="updateInfo">
          <input v-model="pokemon.height" type="number" class="form-control mb-2" placeholder="Height" />
          <input v-model="pokemon.weight" type="number" class="form-control mb-2" placeholder="Weight" />
          <button class="btn btn-primary">Save</button>
        </form>
      </div>
    </div>
  </div>
</template>

<script>
import { usePokemonStore } from '../stores/pokemonStore'
import { computed } from 'vue'
import { useRoute } from 'vue-router'

export default {
  setup() {
    const route = useRoute()
    const store = usePokemonStore()

    const pokemon = computed(() =>
      store.pokemons.find(p => p.name === route.params.name)
    )

    const updateInfo = () => {
      store.updatePokemon(pokemon.value)
      alert('Updated successfully!')
    }

    return { pokemon, updateInfo }
  }
}
</script>
