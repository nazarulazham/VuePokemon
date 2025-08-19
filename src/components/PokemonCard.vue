<template>
  <div class="card h-100" @click="$router.push(`/pokemon/${pokemon.name}`)" style="cursor:pointer;">
    <img :src="pokemon.image" class="card-img-top" alt="pokemon" />
    <div class="card-body text-center">
      <h5 class="card-title text-capitalize">{{ pokemon.name }}</h5>
      <p class="card-text">
        Height: {{ pokemon.height }} | Weight: {{ pokemon.weight }}<br>
        Types: {{ pokemon.types.join(', ') }}
      </p>
    </div>
  </div>
</template>

<script>
export default {
  props: ['pokemon']
};
</script>
