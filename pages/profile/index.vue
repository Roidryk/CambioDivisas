<script setup lang="ts">
import type { RefSymbol } from '@vue/reactivity';
import {ref} from 'vue';

var mailValidator = require('email-validator')
var passwordValidator = require('password-validator')

var schema = new passwordValidator();
schema
.is().min(8)                                    
.is().max(100)                                  
.has().uppercase()                              
.has().lowercase()                              
.has().digits()                                
.has().not().spaces()                           
.is().not().oneOf(['Passw0rd', 'Password123']);

useHead({
  title: 'Profile'
})

const editable = ref(false)


//Official data
const name = ref('')
const surname = ref('')
const secondSurname = ref('')
const mail = ref('')
const passwd = ref('');

//Temp data
const tempName = ref('John')
const tempSurname = ref('Jane')
const tempSecondSurname = ref('Doe')
const tempMail = ref('example@hotmail.com')
const tempPasswd = ref('');
const tempConfirmPasswd = ref('');

//
function commitChanges(){
  name.value = tempName.value
  surname.value = tempSurname.value
  secondSurname.value = tempSecondSurname.value
  mail.value = tempMail.value
  passwd.value = tempPasswd.value
}

function checkFields(){
  if(tempPasswd === tempConfirmPasswd ){
    commitChanges();
    editable.value = !editable.value 
  }else{

  }
}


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
    <input type="text" id="name-input" v-model="tempName" :readonly="!editable">
    <p>Surname</p>
    <input type="text" id="surname-input" v-model="tempSurname" :readonly="!editable" >
    <p>Second surname</p>
    <input type="text" id="second-surname-input" v-model="tempSecondSurname" :readonly="!editable" >
    <p>Mail</p>
    <input type="text" id="email-input" v-model="tempMail" :readonly="!editable"><br>
      <p v-if="editable">Password</p><input type="password" id="password-input" placeholder="Password" v-model="tempPasswd" v-if="editable"><br>
      <p v-if="editable">Confirm Password</p><input type="password" id="confirm-password-input" placeholder="Confirm Password" v-model="tempConfirmPasswd" v-if="editable"><br>
      <button class="button-styling button-default-background" @click="editable = true" v-if="!editable">Edit</button><br>
      <button class="button-styling button-green-background" v-if="editable" @click="checkFields()">Save</button>
      <button class="button-styling button-red-background" v-if="editable" @click="editable = false">Cancel</button>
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
    margin-top: 20px;
    margin-right: 20px;
    width:auto;
    }

    .button-default-background{
      background-color:rgb(27, 38, 64);
    }

    .button-red-background{
      background-color: red
    }

    .button-green-background{
      background-color: green; 
    }
    
</style>