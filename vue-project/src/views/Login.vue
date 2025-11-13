<template>
  <router-link to="/registro">¿No tenés cuenta? Registrate</router-link>

  <div class="main-container centered-flex">
    <div class="form-container">
      <h1 class="title">Iniciar Sesión</h1>

      <form @submit.prevent="ingresar">
        <label for="uname">Usuario:</label>
        <input type="text" v-model="login.usuario" id="uname"><br>

        <label for="pass">Contraseña:</label>
        <input type="password" v-model="login.contraseña" id="pass"><br>

        <div class="btn-container">
          <button id="login-btn" type="submit">Logearse</button>
        </div>

        <p class="msg"></p>
      </form>

      <p v-if="mensaje" :style="{ color: error ? 'red' : '#92ff92' }">
        {{ mensaje }}
      </p>
    </div>
  </div>
</template>

<script setup>
import axios from 'axios'
import { ref, onMounted } from 'vue'

var login = ref({
  usuario: '',
  contraseña: ''
})
var mensaje = ref('')
var error = ref(false)

async function ingresar() {
  try {
    const response = await axios.post('http://localhost:3000/api/logeo', {
      usuario: login.value.usuario,
      contraseña: login.value.contraseña
    })

    if (response.data.success) {
      mensaje.value = `Bienvenido, Sr. ${login.value.usuario}`
      error.value = false
    } else {
      mensaje.value = response.data.mensaje || 'Credenciales incorrectas'
      error.value = true
    }
  } catch (err) {
    mensaje.value = 'Error al conectar con el servidor.'
    error.value = true
    console.error(err)
  }

  // Limpiar campos
  login.value.usuario = ''
  login.value.contraseña = ''
}

// Aquí va tu lógica DOM, activada cuando el componente ya existe
onMounted(() => {
  const uname = document.querySelector('#uname')
  const pass = document.querySelector('#pass')
  const btnContainer = document.querySelector('.btn-container')
  const btn = document.querySelector('#login-btn')
  const form = document.querySelector('form')
  const msg = document.querySelector('.msg')

  btn.disabled = true

  function shiftButton() {
    showMsg()
    const positions = ['shift-left', 'shift-top', 'shift-right', 'shift-bottom']
    const currentPosition = positions.find(dir => btn.classList.contains(dir))
    const nextPosition = positions[(positions.indexOf(currentPosition) + 1) % positions.length]
    btn.classList.remove(currentPosition)
    btn.classList.add(nextPosition)
  }

  function showMsg() {
    const isEmpty = uname.value === '' || pass.value === ''
    btn.classList.toggle('no-shift', !isEmpty)

    if (isEmpty) {
      btn.disabled = true
      msg.style.color = 'rgb(218 49 49)'
      msg.innerText = 'Completa ambos campos para continuar'
    } else {
      msg.innerText = 'Listo para iniciar sesión'
      msg.style.color = '#92ff92'
      btn.disabled = false
      btn.classList.add('no-shift')
    }
  }

  // Eventos (ahora funcionan correctamente)
  btnContainer.addEventListener('mouseover', shiftButton)
  btn.addEventListener('mouseover', shiftButton)
  form.addEventListener('input', showMsg)
  btn.addEventListener('touchstart', shiftButton)
})
</script>

<style scoped>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  font-family: 'Inter', sans-serif;
}

body {
  background: #0f0f15;
  color: #e0e0ff;
}

.main-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
}

.form-container {
  width: 500px;
  padding: 3rem;
  background: #1a1a25;
  border-radius: 16px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
  border: 1px solid #2d2d44;
  position: relative;
}

.title {
  text-align: center;
  margin-bottom: 2rem;
  font-size: 1.8rem;
  font-weight: 700;
  color: #f0f0ff;
}

form {
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
}

label {
  display: block;
  margin-bottom: 0.5rem;
  color: #c0c0e0;
  font-weight: 500;
}

input {
  width: 100%;
  padding: 12px 16px;
  border: 1px solid #3a3a5a;
  border-radius: 10px;
  font-size: 16px;
  background: #252535;
  color: #f0f0ff;
  transition: border-color 0.3s, box-shadow 0.3s;
}

input:focus {
  outline: none;
  border-color: #8678f9;
  box-shadow: 0 0 0 3px rgba(134, 120, 249, 0.2);
}

/* Centrar el contenedor del botón */
.btn-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 60px; /* da espacio para que el botón se mueva sin salir */
  position: relative;
  margin-top: 0.5rem;
}

#login-btn {
  padding: 10px 24px;
  border: none;
  background: linear-gradient(135deg, #4f46e5, #7e22ce);
  color: white;
  font-weight: 600;
  font-size: 16px;
  border-radius: 12px;
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}

#login-btn:hover {
  box-shadow: 0 4px 12px rgba(109, 40, 217, 0.4);
}

/* Animaciones del botón escurridizo */
.shift-left {
  transform: translate(calc(-50% - 120%), -50%) !important;
}

.shift-right {
  transform: translate(calc(-50% + 120%), -50%) !important;
}

.shift-top {
  transform: translate(-50%, calc(-50% - 120%)) !important;
}

.shift-bottom {
  transform: translate(-50%, calc(-50% + 120%)) !important;
}

.no-shift {
  transform: translate(-50%, -50%) !important;
}

.msg {
  text-align: center;
  min-height: 1.4rem;
  color: #fa2929;
  margin-top: 0.5rem;
}

</style>