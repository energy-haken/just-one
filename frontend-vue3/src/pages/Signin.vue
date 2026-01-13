<script setup lang="ts">
import { useRouter } from 'vue-router'
import JSLogo from '../assets/title_no_back.svg'
import BackgroundTriangles from '../components/BackTriangles.vue'
import '../styles/Signin.css'

const router = useRouter()

const goToSignup = (): void => {
  router.push('/')
}
</script>

<template>
  <BackgroundTriangles :count="50" />

  <div class="header">
    <img :src="JSLogo" class="logo" alt="Just One logo" />
    <div>
      <button class="btn-signup" @click="goToSignup">
        S'inscrire
      </button>
    </div>
  </div>

  <div class="signup-form">
    <input type="text" placeholder="Pseudo" class="input" />
    <input type="password" placeholder="Mot de passe" class="input" />
    <div class="btn-create">
      <button>Se connecter</button>
    </div>
  </div>
</template>
