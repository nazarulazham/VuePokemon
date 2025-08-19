import { defineStore } from 'pinia';
import axios from 'axios';

export const usePokemonStore = defineStore('pokemon', {
  state: () => ({
    pokemons: [],
    loading: false,
    error: null
  }),
  actions: {
    async fetchPokemons(limit = 100) {
      this.loading = true;
      try {
        const res = await axios.get(`https://pokeapi.co/api/v2/pokemon?limit=${limit}`);
        const detailed = await Promise.all(
          res.data.results.map(async (p) => {
            const detail = await axios.get(p.url);
            return {
              id: detail.data.id,
              name: detail.data.name,
              image: detail.data.sprites.other['official-artwork'].front_default,
              height: detail.data.height,
              weight: detail.data.weight,
              types: detail.data.types.map(t => t.type.name)
            };
          })
        );
        this.pokemons = detailed;
      } catch (err) {
        this.error = err.message;
      } finally {
        this.loading = false;
      }
    },
    updatePokemon(updated) {
      const index = this.pokemons.findIndex(p => p.name === updated.name);
      if (index !== -1) {
        this.pokemons[index] = updated;
      }
    }
  }
});