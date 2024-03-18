import { defineStore } from "pinia";

export const useTitleStore = defineStore("title", {
  state() {
    return {
      pageTitle: "",
    };
  },
  actions: {
    setPageTitle(newTitle) {
      this.pageTitle = newTitle;
    },
  },
  getters: {
    getPageTitle() {
      return this.pageTitle;
    },
  },

  // https://pinia.vuejs.org/core-concepts/state.html
});
