<template>
  <div class="contacts">
    <header class="header">
      <nav class="nav">
        <div class="nav-brand">ООО "Лидер"</div>
        <ul class="nav-menu">
          <li><router-link to="/">Главная</router-link></li>
          <li><router-link to="/about">О компании</router-link></li>
          <li><router-link to="/services">Услуги</router-link></li>
          <li><router-link to="/contacts">Контакты</router-link></li>
          <li v-if="!appStore.user"><router-link to="/login">Вход</router-link></li>
          <li v-else><a href="#" @click.prevent="appStore.logout()">Выйти</a></li>
        </ul>
      </nav>
    </header>

    <main class="main">
      <section class="hero" :style="{ background: 'linear-gradient(rgba(0,0,0,0.35), rgba(0,0,0,0.35)), url(/images/contacts.jpg.png)', backgroundSize: 'cover', backgroundPosition: 'center' }">
        <h1 class="hero-title">{{ appStore.siteSettings.contactsPage.title }}</h1>
        <p class="hero-subtitle">{{ appStore.siteSettings.contactsPage.subtitle }}</p>
      </section>

      <section class="contacts-content">
        <div class="container">
          <div class="contact-info">
            <h2>Контактная информация</h2>
            <div class="info-grid">
              <div class="info-item">
                <h3>Адрес</h3>
                <p>{{ appStore.siteSettings.contactsPage.address }}</p>
              </div>
              <div class="info-item">
                <h3>Телефон</h3>
                <p>{{ appStore.siteSettings.contactsPage.phone1 }}</p>
                <p>{{ appStore.siteSettings.contactsPage.phone2 }}</p>
              </div>
              <div class="info-item">
                <h3>Email</h3>
                <p>{{ appStore.siteSettings.contactsPage.email1 }}</p>
                <p>{{ appStore.siteSettings.contactsPage.email2 }}</p>
              </div>
              <div class="info-item">
                <h3>Режим работы</h3>
                <p v-for="(line, index) in appStore.siteSettings.contactsPage.workHours.split('\n')" :key="index">{{ line }}</p>
              </div>
            </div>
          </div>

          <div class="contact-form">
            <h2>Напишите нам</h2>
            <form @submit.prevent="sendMessage">
              <div class="form-group">
                <label for="name">Имя</label>
                <input type="text" id="name" v-model="formData.name" required>
              </div>
              <div class="form-group">
                <label for="email">Email</label>
                <input type="email" id="email" v-model="formData.email" required>
              </div>
              <div class="form-group">
                <label for="phone">Телефон</label>
                <input type="tel" id="phone" v-model="formData.phone">
              </div>
              <div class="form-group">
                <label for="message">Сообщение</label>
                <textarea id="message" v-model="formData.message" rows="5" required></textarea>
              </div>
              <button type="submit" class="btn-primary">Отправить сообщение</button>
            </form>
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
import { store } from '../../stores'

const appStore = store()

const formData = ref({
  name: '',
  email: '',
  phone: '',
  message: ''
})

const sendMessage = () => {
  // В реальном приложении здесь будет отправка данных на сервер
  alert('Сообщение отправлено! Мы свяжемся с вами в ближайшее время.')
  formData.value = { name: '', email: '', phone: '', message: '' }
}
</script>

<style scoped>
.contacts {
  font-family: 'Inter', sans-serif;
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

.main {
  min-height: calc(100vh - 200px);
  background: #f5f5f5;
}

.hero {
  text-align: center;
  padding: 4rem 2rem;
  background: linear-gradient(135deg, #fff 0%, #f8f9fa 100%);
}

.hero-title {
  font-family: 'Kurale', serif;
  font-size: 3rem;
  color: white;
  margin-bottom: 1rem;
  text-shadow: 0 2px 10px rgba(0,0,0,0.5);
}

.hero-subtitle {
  font-size: 1.2rem;
  color: white;
  opacity: 0.9;
  margin-bottom: 2rem;
  text-shadow: 0 2px 10px rgba(0,0,0,0.5);
}

.contacts-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 4rem 2rem;
}

.container h2 {
  font-family: 'Kurale', serif;
  color: #333;
  margin-bottom: 2rem;
}

.contact-info {
  margin-bottom: 3rem;
}

.info-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
}

.info-item {
  background: white;
  padding: 2rem;
  border-radius: 10px;
  box-shadow: 0 5px 15px rgba(0,0,0,0.1);
}

.info-item h3 {
  color: #b24040;
  margin-bottom: 1rem;
  font-size: 1.3rem;
}

.info-item p {
  color: #666;
  line-height: 1.6;
  margin-bottom: 0.5rem;
}

.contact-form {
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
  font-weight: 500;
  color: #333;
}

.form-group input,
.form-group textarea {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #ddd;
  border-radius: 5px;
  font-size: 1rem;
  transition: border-color 0.3s;
}

.form-group input:focus,
.form-group textarea:focus {
  outline: none;
  border-color: #b24040;
}

.btn-primary {
  background: #b24040;
  color: white;
  border: none;
  padding: 1rem 2rem;
  font-size: 1.1rem;
  border-radius: 5px;
  cursor: pointer;
  transition: background 0.3s;
}

.btn-primary:hover {
  background: #8d3333;
}

.footer {
  background: #333;
  color: white;
  text-align: center;
  padding: 1rem 0;
}
</style>