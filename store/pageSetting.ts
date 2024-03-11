import { defineStore} from "pinia";

// Función watch personalizada


export const useTitleStore = defineStore("title", {
  state() {
    return {
      pageTitle: "",
    };
  },
  actions: {
    setPageTitle(newTitle: string) {
      this.pageTitle = newTitle;
    },
  },
});

// Observa cambios en pageTitle y actualiza el título del documento
watch(
  () => useTitleStore().pageTitle, // Accede directamente a la propiedad pageTitle
  (value, oldValue) => {
    console.log('este es watch ts')
    document.title = value;
  }
);
