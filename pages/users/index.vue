<script>
  import {  TwButton, TwInput, TwForm, } from "vue3-tailwind";
  import panel from "/components/general/panel.vue";
  
  
  export default {
    components: {
    panel,
    TwButton,
    TwForm,
    TwInput,
},
  }
  </script>

<template>
    <div class="grid grid-cols-6 xl:grid-cols-4">
        
        <panel tailwind-class="sm:col-span-6 md:col-span-1 lg:col-span-1 xl:col-span-1 xl:row-span-2 p-4 flex items-center justify-center">
            <div>
                <img src="https://i.pinimg.com/474x/2a/2e/7f/2a2e7f0f60b750dfb36c15c268d0118d.jpg" alt="foto de perfil">
            </div>
        </panel>
            
        <panel tailwind-class="sm:col-span-6 md:col-span-6 lg:col-span-6 xl:col-span-3 p-4">
            <div class="p-6">
                <TwButton
                    icon="mail"
                    variant="light"
                    class="w-full text-sky-900 dark:text-gray-300"
                    text-position="left"
                    ripple
                >
                    Email
                </TwButton>
            </div>
            <div>
                <TwInput class="dark:text-gray-200"/>  
            </div>
        </panel>

        <panel tailwind-class="sm:col-span-6 md:col-span-6 lg:col-span-6 xl:col-span-3 p-4">
            <div class="p-6">
                <TwButton
                    icon="user"
                    variant="light"
                    class="w-full text-sky-900 dark:text-gray-300"
                    text-position="left"
                    ripple
                >
                    Username
                </TwButton>
            </div>
            <div>
                <TwInput class="dark:text-gray-200"/>
            </div>
        </panel>

        <panel tailwind-class="sm:col-span-6 md:col-span-6 lg:col-span-6 xl:col-span-4 p-4">
                <div class="p-6">
                    <TwButton
                        icon="book"
                        variant="light"
                        class="w-full text-sky-900 dark:text-gray-300"
                        text-position="left"
                        ripple
                    >
                        Password 
                    </TwButton>
                </div>
                <div>
                    <TwInput class="dark:text-gray-200"/>
                </div>       
        </panel>

        <panel tailwind-class="sm:col-span-6 md:col-span-6 lg:col-span-6 xl:col-span-4 p-4" style="min-height: 450px;">
            <div class="p-6">
                <TwButton
                    icon="book"
                    variant="light"
                    class="w-full text-sky-900 dark:text-gray-300"
                    text-position="left"
                    ripple
                >
                    Bio
                </TwButton>
            </div>
            <div>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing </p>
            </div>    
        </panel>
    </div>
</template>

<style scoped>

button {
    font-weight: bold;
    
}

</style>