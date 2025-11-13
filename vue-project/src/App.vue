<!-- App.vue -->
<template>
  <div class="fondo">
    <div id="app">
      <router-view />

      <!-- Botón solo visible en la ruta "/" -->
      <div v-if="$route.path === '/'" class="link-container">
      </div>
    </div>
  </div>
</template>

<script setup>
// No hace falta código aquí
</script>

<style>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');

* {
  font-family: 'Inter', sans-serif;
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.fondo {
  background-color: #0f0f15;
  color: #e0e0ff;
  min-height: 100vh;
}

#app {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background-color: #0f0f15;
  min-height: 100vh;
  padding: 1rem;
}

/* Estilos para el botón de registro (por si se usa en el futuro) */
.registro-btn {
  background-color: #1e1e2d;
  color: #c4b5fd;
  border: 1px solid #3a3a5a;
  border-radius: 8px;
  padding: 8px 16px;
  cursor: pointer;
  transition: all 0.2s ease;
  font-family: 'Inter', sans-serif;
  font-weight: 500;
}

.registro-btn:hover {
  background-color: #2d2d44;
  color: #e0e0ff;
  border-color: #6d28d9;
}
</style>