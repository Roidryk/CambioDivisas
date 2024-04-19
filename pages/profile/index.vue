<script setup lang="ts">
import {ref} from 'vue';
useHead({
  title: 'Profile'
})

const name = ref('John')
const surname = ref('Jane')
const secondSurname = ref('Doe')
const mail = ref('example@hotmail.com')
const editable = ref(false)
const passwd = ref('');
const confirmPasswd = ref('');


</script>

<template>
  <div>
    <h1 class="text-3xl font-bold">
      Profile
    </h1>
    <hr class="my-2 border dark:border-gray-700" />
  </div>
  <center>
  <div class="profile-info text-2xl">
    <div class="pfp"><img src="/images/profile.jpeg"></div>
    <p>Name</p>
    <input type="text" id="name-input" v-model="name" :readonly="!editable">
    <p>Surname</p>
    <input type="text" id="surname-input" v-model="surname" :readonly="!editable" >
    <p>Second surname</p>
    <input type="text" id="second-surname-input" v-model="secondSurname" :readonly="!editable" >
    <p>Mail</p>
    <input type="text" id="email-input" v-model="mail" :readonly="!editable"><br>
      <p v-if="editable">Password</p><input type="password" id="password-input" placeholder="Password" v-model="passwd" v-if="editable"><br>
      <p v-if="editable">Confirm Password</p><input type="password" id="confirm-password-input" placeholder="Confirm Password" v-model="confirmPasswd" v-if="editable"><br>
      <button class="button-styling" @click="editable = true">Edit</button><br>
      <button class="button-styling" v-if="editable" @click="editable = false">Save</button>
  </div>
</center>
</template>

<style>
 input{
    border-radius: 5px;
    color: gray;
    border: 1px solid gray;
    padding: 5px;
    width: auto;
    height: fit-content;
    
  }

  p{
    color:rgb(82, 60, 107);
    font-weight: bold;
  }

  .profile-info{
    background-color: white;
    padding: 50px;
    border-radius: 15px;
    width: 700px;
    height: fit-content;
    display: flex;
    justify-content: center;
    flex-direction: column;
  }

  .profile-info p {
    display: flex;
    justify-content: flex-start;

  }

  .pfp img{
    width: 250px;
    height: 250px;
    border-radius: 100%  ;
  }


 .button-styling{
    border-radius: 15px;
    padding: 10px;
    color: white;
    background-color:rgb(27, 38, 64);
    margin-top: 20px;
    margin-right: 20px;
    width:auto;
    }

    
</style>