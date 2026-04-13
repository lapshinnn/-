<template>
  <div class="login">
    <header class="header">
      <nav class="nav">
        <div class="nav-brand">ООО "Лидер"</div>
        <ul class="nav-menu">
          <li><router-link to="/">Главная</router-link></li>
          <li><router-link to="/about">О компании</router-link></li>
          <li><router-link to="/services">Услуги</router-link></li>
          <li><router-link to="/contacts">Контакты</router-link></li>
          <li v-if="!appStore.user"><router-link to="/login">Вход</router-link></li>
          <li v-else><router-link to="/admin">Админ панель</router-link></li>
        </ul>
      </nav>
    </header>

    <main class="main">
      <section class="hero">
        <h1 class="hero-title">Вход в систему</h1>
      </section>

      <section class="login-content">
        <div class="container">
          <div class="login-form">
            <div class="tabs">
              <button :class="{ active: (activeTab == 'login') }" @click="activeTab = 'login'">Вход</button>
              <button :class="{ active: (activeTab == 'register') }" @click="activeTab = 'register'">Регистрация</button>
            </div>

            <div v-if="activeTab === 'login'">
              <div class="form-group">
                <label>Логин</label>
                <input v-model="login" type="text" placeholder="Введите логин">
              </div>
              <div class="form-group">
                <label>Пароль</label>
                <input v-model="password" type="password" placeholder="Введите пароль">
              </div>
              <button @click="handleLogin" class="btn-primary">Войти</button>
            </div>

            <div v-if="activeTab === 'register'">
              <div class="form-group">
                <label>Имя</label>
                <input v-model="registerName" type="text" placeholder="Введите ваше имя">
              </div>
              <div class="form-group">
                <label>Email</label>
                <input v-model="registerEmail" type="email" placeholder="Введите email">
              </div>
              <div class="form-group">
                <label>Логин</label>
                <input v-model="registerLogin" type="text" placeholder="Придумайте логин">
              </div>
              <div class="form-group">
                <label>Пароль</label>
                <input v-model="registerPassword" type="password" placeholder="Придумайте пароль">
              </div>
              <div class="form-group">
                <label>Повторите пароль</label>
                <input v-model="registerPasswordConfirm" type="password" placeholder="Повторите пароль">
              </div>
              <button @click="handleRegister" class="btn-primary">Зарегистрироваться</button>
            </div>

            <div v-if="error" class="error">{{ error }}</div>
            <div v-if="success" class="success">{{ success }}</div>
            <div class="hint">
              <p>Тестовые данные:</p>
              <p>👤 Пользователь: <code>user / user</code></p>
              <p>🔑 Администратор: <code>admin / admin</code></p>
            </div>
          </div>
        </div>
      </section>
    </main>

    <footer class="footer">
      <p>&copy; 2026 ООО "Лидер". Все права защищены.</p>
    </footer>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { store } from '@/stores'

const router = useRouter()
const appStore = store()

if (appStore.user) {
  router.push('/admin')
}

const activeTab = ref('login')
const login = ref('')
const password = ref('')
const error = ref('')
const success = ref('')

const registerName = ref('')
const registerEmail = ref('')
const registerLogin = ref('')
const registerPassword = ref('')
const registerPasswordConfirm = ref('')

const handleLogin = () => {
  error.value = ''
  success.value = ''
  
  if (login.value === 'admin' && password.value === 'admin') {
    appStore.login({ name: 'Администратор', role: 'admin' })
    router.push('/admin')
    return
  }

  if (login.value === 'user' && password.value === 'user') {
    appStore.login({ name: 'Пользователь', role: 'user' })
    router.push('/')
    return
  }
  
  // Проверка зарегистрированных пользователей
  const users = JSON.parse(localStorage.getItem('registeredUsers') || '[]')
  const foundUser = users.find(function(u) { return u.login == login.value && u.password == password.value })
  
  if (foundUser) {
    appStore.login({ name: foundUser.name, email: foundUser.email, role: 'user' })
    router.push('/')
    return
  }
  
  error.value = 'Неверный логин или пароль'
}

const handleRegister = () => {
  error.value = ''
  success.value = ''

  if (!registerName.value || !registerEmail.value || !registerLogin.value || !registerPassword.value) {
    error.value = 'Заполните все поля'
    return
  }

  if (registerPassword.value !== registerPasswordConfirm.value) {
    error.value = 'Пароли не совпадают'
    return
  }

  const users = JSON.parse(localStorage.getItem('registeredUsers') || '[]')
  
  if (users.find(function(u) { return u.login == registerLogin.value })) {
    error.value = 'Пользователь с таким логином уже существует'
    return
  }

  const newUser = {
    name: registerName.value,
    email: registerEmail.value,
    login: registerLogin.value,
    password: registerPassword.value,
    role: 'user',
    createdAt: new Date().toISOString()
  }

  users.push(newUser)
  localStorage.setItem('registeredUsers', JSON.stringify(users))

  success.value = '✅ Регистрация прошла успешно! Теперь вы можете войти.'
  activeTab.value = 'login'
  login.value = registerLogin.value

  // Очистка формы
  registerName.value = ''
  registerEmail.value = ''
  registerLogin.value = ''
  registerPassword.value = ''
  registerPasswordConfirm.value = ''
}
</script>

<style scoped>
.login {
  font-family: 'Inter', sans-serif;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.main {
  flex: 1;
  background: #f5f5f5;
}

.header {
  background: #fff;
  padding: 1rem 0;
  box-shadow: 0 2px 5px rgba(0,0,0,0.1);
}

.nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
}

.nav-brand {
  font-family: 'Kurale', serif;
  font-size: 1.5rem;
  color: #b24040;
  font-weight: bold;
}

.nav-menu {
  display: flex;
  list-style: none;
  gap: 2rem;
}

.nav-menu a {
  text-decoration: none;
  color: #333;
  font-weight: 500;
  transition: color 0.3s;
}

.nav-menu a:hover {
  color: #b24040;
}

.hero {
  text-align: center;
  padding: 4rem 2rem;
  background: linear-gradient(135deg, #fff 0%, #f8f9fa 100%);
}

.hero-title {
  font-family: 'Kurale', serif;
  font-size: 3rem;
  color: #333;
  margin-bottom: 1rem;
}

.login-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 4rem 2rem;
}

.login-form {
  max-width: 400px;
  margin: 0 auto;
  background: white;
  padding: 2rem;
  border-radius: 10px;
  box-shadow: 0 5px 15px rgba(0,0,0,0.1);
}

.form-group {
  margin-bottom: 1.5rem;
}

.form-group label {
  display: block;
  margin-bottom: 0.5rem;
  color: #333;
  font-weight: 500;
}

.form-group input {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #ddd;
  border-radius: 5px;
  font-size: 1rem;
}

.btn-primary {
  width: 100%;
  background: #b24040;
  color: white;
  border: none;
  padding: 1rem;
  font-size: 1.1rem;
  border-radius: 5px;
  cursor: pointer;
  transition: background 0.3s;
}

.tabs {
  display: flex;
  margin-bottom: 2rem;
  gap: 1rem;
}

.tabs button {
  flex: 1;
  padding: 0.75rem;
  border: none;
  background: #f5f5f5;
  border-radius: 5px;
  cursor: pointer;
  font-size: 1rem;
  transition: all 0.3s;
}

.tabs button.active {
  background: #b24040;
  color: white;
}

.btn-primary:hover {
  background: #8d3333;
}

.error {
  margin-top: 1rem;
  color: #dc3545;
  text-align: center;
}

.success {
  margin-top: 1rem;
  padding: 1rem;
  background: #d4edda;
  color: #155724;
  border-radius: 5px;
  text-align: center;
}

.hint {
  margin-top: 2rem;
  padding-top: 1rem;
  border-top: 1px solid #eee;
  color: #666;
  font-size: 0.9rem;
  line-height: 1.6;
}

.hint code {
  background: #f5f5f5;
  padding: 2px 6px;
  border-radius: 3px;
  font-family: monospace;
}

.footer {
  background: #333;
  color: white;
  text-align: center;
  padding: 1rem 0;
}
</style>