<!-- <script setup lang="ts">
import { RouterView } from "vue-router";

</script>

<template>
  <router-view />
</template> -->

<script lang="ts">
import { RouterView } from "vue-router";
import NavbarBase from "@/components/NavbarBase.vue";

export default {
  components: {
    NavbarBase,
    RouterView,
  },

  data() {
    return {
      logo_fapes: "./public/logo_FAPES.png",
      app_name: "CRUD Teste",
    };
  },
};
</script>

<template>
  <div class="app-container">
    <NavbarBase :logo="logo_fapes"/>
    <div class="content-container">
      <router-view />
    </div>
  </div>
</template>

<style scoped>
.app-container {
  display: flex;
  flex-direction: column;
  height: 100vh;
}

.content-container {
  flex: 1;
  margin-top: 60px; /* Espaço para a Navbar fixa */
  padding: 1rem;
  overflow-y: auto;
}
</style>
