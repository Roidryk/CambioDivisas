<script setup lang="ts">
useHead({
  title: 'Profile'
})

const name = ref('John')
const lastName = ref('Doe')
const mail = ref('example@hotmail.com')
const balance = ref(0.0)


</script>

<template>
  <div>
    <h1 class="text-3xl font-bold">
      Profile
    </h1>
    <hr class="my-2 border dark:border-gray-700" />
  </div>
  <div class="profile-info text-3xl font-bold">
    <p>Name: {{ name }}  {{ lastName }}</p>
    <p>Mail: {{ mail }}</p>
    <p>Balance: {{ balance }}$</p>
    <div class="edit-button-container">
      <input type="button" value="Edit" class="edit-button">
    </div>
  </div>
</template>

<style>
  .profile-info{
    color: gray;
  }

  .edit-button{
    color: white;
    background-color: rgb(80, 59, 105);
    border-radius: 15px;
    padding: 10px;
    margin-top: 20px
  }
</style>