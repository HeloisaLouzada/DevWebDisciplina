<template>
  <nav>
    <div class="logo">
      <img :src="logo" alt="Logo FAPES" id="logo" />
    </div>

    <div class="nav-links">
      <RouterLink v-for="route in routes" :key="route.path" :to="route.path">
        {{ route.name }}
      </RouterLink>
    </div>
  </nav>
</template>

<script lang="ts">
import { router } from "@/router/index.ts";

export default {
  name: "NavbarBase",
  props: ["logo"],

  data() {
    return {
      routes: router.options.routes, //Obtém as rotas do roteador
    };
  },
};
</script>

<style scoped>
nav {
  display: flex;
  justify-content: space-between; /* Distribui igualmente os itens */
  align-items: center; /* Alinha verticalmente os itens */
  height: 60px;
  width: 100%;
  background-color: #1976d2;
  box-shadow: 0 2px 4px -2px gray; /* Adiciona um sombreado na navbar f8f9fa*/
}

.nav-links {
  display: flex;
  gap: 50px; /* Espaçamento entre os links */
}

nav a {
  text-decoration: none;
  color: #f8f9fa;
  font-weight: bold;
}


nav a.router-link-active {
  color: #2c388c;
}

.logo {
  margin-left: 20px; /* Gruda a logo na esquerda */
}

#logo {

  width: 300px;
  height: 75px;
}
</style>
