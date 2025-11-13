<template>
  <div class="page-wrapper">
    <router-link to="/" class="back-link">
      <span class="arrow">←</span> Volver al Login
    </router-link>
    
    <div class="registro-container">
      <h1>Registro de Estudiantes</h1>

      <form @submit.prevent="registrar" class="form-registro">
        <div class="form-group">
          <label>Nombre Completo</label>
          <input type="text" placeholder="Ingresa tu nombre completo" v-model="estudiante.nombre" required>
        </div>

        <div class="form-group">
          <label>Carrera</label>
          <input type="text" placeholder="Ingresa tu carrera" v-model="estudiante.carrera" required>
        </div>

        <div class="form-group">
          <label>Usuario</label>
          <input type="text" placeholder="Elige un nombre de usuario" v-model="estudiante.usuario" required>
        </div>

        <div class="form-group">
          <label>Contraseña</label>
          <input type="password" placeholder="Crea una contraseña" v-model="estudiante.contraseña" required>
        </div>

        <button type="submit" class="btn-registrar">Registrar</button>
      </form>

      <p v-if="mensaje" class="mensaje" :class="{ 'mensaje-error': mensaje.includes('Error') }">
        {{ mensaje }}
      </p>

      <div class="lista-section">
        <h2>Lista de Estudiantes</h2>
        <div class="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Nombre</th>
                <th>Carrera</th>
                <th>Usuario</th>
                <th>Contraseña</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="i in estudiantes" :key="i.usuario">
                <td>{{ i.nombre }}</td>
                <td>{{ i.carrera }}</td>
                <td>{{ i.usuario }}</td>
                <td>{{ i.contraseña }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import axios from 'axios'
import { ref, onMounted } from 'vue'

const estudiantes = ref([])
const estudiante = ref({
  nombre: '',
  carrera: '',
  usuario: '',
  contraseña: ''
})

const mensaje = ref('')

async function registrar() {
  try {
    const respuesta = await axios.post('http://localhost:3000/base de datos docentes/estudiantes', estudiante.value)

    if (respuesta.data.success) {
      estudiantes.value.push({ ...estudiante.value })
      mensaje.value = "Datos guardados correctamente ✅"

      estudiante.value = { nombre: '', carrera: '', usuario: '', contraseña: '' }
      setTimeout(() => mensaje.value = '', 3000)
    } else {
      mensaje.value = "Error al guardar: " + (respuesta.data.error || "")
    }
  } catch (error) {
    mensaje.value = "Error al guardar: " + error.message
  }
}

onMounted(async () => {
  try {
    const respuesta = await axios.get('http://localhost:3000/api/estudiantes')
    estudiantes.value = respuesta.data
  } catch (error) {
    mensaje.value = "Error al cargar los datos"
    console.error(error.message)
  }
})
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');

.page-wrapper {
  padding: 2rem;
  font-family: 'Inter', sans-serif;
  background: #0f0f15;
  min-height: 100vh;
  color: #e0e0ff;
}

.back-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: #a78bfa;
  text-decoration: none;
  font-size: 16px;
  margin-bottom: 2rem;
  padding: 10px 18px;
  border-radius: 10px;
  background: rgba(109, 40, 217, 0.1);
  transition: all 0.3s ease;
}

.back-link:hover {
  background: rgba(109, 40, 217, 0.2);
  color: #c4b5fd;
}

.arrow {
  font-size: 20px;
}

.registro-container {
  background: #1a1a25;
  padding: 2.5rem;
  border-radius: 16px;
  max-width: 800px;
  margin: 0 auto;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
  border: 1px solid #2d2d44;
}

h1 {
  color: #f0f0ff;
  margin-bottom: 1.8rem;
  font-size: 2rem;
  font-weight: 700;
}

h2 {
  color: #e0e0ff;
  margin: 2rem 0 1.2rem;
  font-size: 1.4rem;
  font-weight: 600;
}

.form-registro {
  margin-bottom: 2rem;
}

.form-group {
  margin-bottom: 1.4rem;
}

.form-group label {
  display: block;
  margin-bottom: 0.5rem;
  color: #c0c0e0;
  font-weight: 500;
  font-size: 15px;
}

.form-group input {
  width: 100%;
  padding: 12px 16px;
  border: 1px solid #3a3a5a;
  border-radius: 10px;
  font-size: 16px;
  background: #252535;
  color: #f0f0ff;
  transition: border-color 0.3s, box-shadow 0.3s;
  box-sizing: border-box;
}

.form-group input:focus {
  outline: none;
  border-color: #8678f9;
  box-shadow: 0 0 0 3px rgba(134, 120, 249, 0.2);
}

.btn-registrar {
  width: 100%;
  padding: 14px;
  background: linear-gradient(135deg, #7e22ce 0%, #6d28d9 100%);
  color: white;
  border: none;
  border-radius: 10px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.3s;
}

.btn-registrar:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(109, 40, 217, 0.4);
}

.mensaje {
  padding: 12px 16px;
  border-radius: 10px;
  background-color: #162e20;
  color: #86efac;
  border: 1px solid #1e402a;
  margin-bottom: 2rem;
  text-align: center;
  font-weight: 500;
}

.mensaje-error {
  background-color: #3c1a1a;
  color: #fca5a5;
  border-color: #5a2121;
}

.lista-section {
  margin-top: 2rem;
  padding-top: 1.5rem;
  border-top: 1px solid #2d2d44;
}

.table-wrapper {
  overflow-x: auto;
  border-radius: 10px;
  border: 1px solid #2d2d44;
  background: #1e1e2d;
}

table {
  width: 100%;
  border-collapse: collapse;
}

thead {
  background-color: #252535;
}

th {
  padding: 14px 16px;
  text-align: left;
  font-weight: 600;
  color: #b0b0d0;
  font-size: 14px;
  border-bottom: 1px solid #3a3a5a;
}

td {
  padding: 12px 16px;
  color: #d0d0f0;
  font-size: 14px;
  border-bottom: 1px solid #2a2a3a;
}

tbody tr:last-child td {
  border-bottom: none;
}

tbody tr:hover {
  background-color: rgba(109, 40, 217, 0.08);
}
</style>