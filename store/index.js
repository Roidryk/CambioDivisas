import { defineStore } from "pinia";

export const useTitleStore = defineStore("title2", {
  state() {
    return {
      pageTitle: "",
    };
  },
  actions: {
    setPageTitle(newTitle) {
      console.log('este es el action js')
      this.pageTitle = newTitle;
    },
  },
  getters: {
    getPageTitle() {
      console.log('este es el getter js')
      return this.pageTitle;
    },
  },

  // https://pinia.vuejs.org/core-concepts/state.html
});
