<template>
  <input type="text"
    class="form-control mb-3"
    placeholder="Search Pokémon..."
    v-model="searchTerm"
    @input="$emit('update-search', searchTerm)" />
</template>

<script>
export default {
  data() {
    return { searchTerm: '' };
  }
};
</script>
