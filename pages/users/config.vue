<script>
import { TwButton, TwInput, TwForm, useDialog, useToast } from "vue3-tailwind";
import panel from "/components/general/panel.vue";
import toast from "/components/general/dialog.vue";


export default {
  components: {
    panel,
    TwButton,
    TwForm,
    TwInput,
    toast,
  },
}
</script>

<template>
  <div class="grid grid-cols-6">
    <panel tailwind-class="col-span-6 p-4">
      <div></div>
    </panel>
    <div class="col-span-6 md:col-start-6 md:col-span-1 p-4 flex justify-center items-center">
      <toast icon="plus" icon2="help-circle" title="¿Quieres añadir un exchange?"/>
    </div>
  </div>
</template>

<style scoped>

button {
    font-weight: bold;
    
}

</style>