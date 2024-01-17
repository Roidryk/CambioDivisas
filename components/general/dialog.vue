<template>
  <TwButton
    @click="toggleDialog"
    :icon="icon"
    variant="light"
    class="w-full text-sky-900 dark:text-gray-300"
    text-position="left"
    ripple
  >
    Añadir exchange
  </TwButton>
</template>

<script>
import { TwButton, useDialog, useToast } from "vue3-tailwind";

export default {
  components: {
    TwButton,
  },
  props: {
    icon: {
      type: String,
      required: true,
    },
    icon2: {
      type: String,
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    yesMessage: {
      type: String,
      default: "Accepted",
    },
    noMessage: {
      type: String,
      default: "Rejected",
    },
  },
  methods: {
    async toggleDialog() {
      const dialog = useDialog();
      const toast = useToast();

      const isConfirmed = await dialog.fire({
        title: this.title, 
        description: this.description, 
        icon: this.icon2, 
      });

      if (!isConfirmed) {
        toast.error({
          message: this.noMessage, 
        });
        return;
      }

      toast.success({
        message: this.yesMessage, 
      });
    },
  },
};
</script>

<style scoped>
button {
  font-weight: bold;
}
</style>
