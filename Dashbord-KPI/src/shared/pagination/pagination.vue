<template>
  <div class="pagination">
    <button @click="changePage(currentPage - 1)" :disabled="currentPage === 1">‹</button>

    <button
      v-for="page in totalPages"
      :key="page"
      :class="{ active: page === currentPage }"
      @click="changePage(page)"
    >
      {{ page }}
    </button>

    <button @click="changePage(currentPage + 1)" :disabled="currentPage === totalPages">›</button>
  </div>
</template>

<script>
import './pagination.scss'
export default {
  props: {
    currentPage: Number,
    totalPages: Number,
    dataList:Array
  },
  methods: {
    changePage(page) {
      if (page >= 1 && page <= this.totalPages) {
        this.$emit("changePage", page);
      }
    },
  },
};
</script>