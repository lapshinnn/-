<template>
  <div class="home">
    <header class="header">
      <nav class="nav">
        <div class="nav-brand">ООО "Лидер"</div>
        <ul class="nav-menu">
          <li><router-link to="/">Главная</router-link></li>
          <li><router-link to="/about">О компании</router-link></li>
          <li><router-link to="/services">Услуги</router-link></li>
          <li><router-link to="/contacts">Контакты</router-link></li>
          <li v-if="!appStore.user"><router-link to="/login">Вход</router-link></li>
          <li v-else-if="appStore.isAdmin()"><router-link to="/admin">Админ панель</router-link></li>
          <li v-else><a href="#" @click.prevent="appStore.logout()">Выйти</a></li>
        </ul>
      </nav>
    </header>

    <main class="main">
      <section class="hero" :style="{ background: 'url(/images/hero.jpg.png)', backgroundSize: 'cover', backgroundPosition: 'center' }">
        <div class="hero-center">
          <h1 class="hero-big">ЛИДЕР</h1>
          <p class="hero-sub">Строительные материалы Владимир</p>
          <button class="hero-button" @click="showOrderForm = true">Связаться с нами</button>
        </div>
        
        <div class="modal-overlay" v-if="showOrderForm" @click="showOrderForm = false">
          <div class="modal" @click.stop>
            <div class="modal-header">
              <h3>Оставить заявку</h3>
              <button class="modal-close" @click="showOrderForm = false">×</button>
            </div>
            <form @submit.prevent="sendOrder">
              <div class="form-group">
                <label>Ваше имя</label>
                <input type="text" v-model="orderForm.name" required>
              </div>
              <div class="form-group">
                <label>Телефон</label>
                <input type="tel" v-model="orderForm.phone" required>
              </div>
              <div class="form-group">
                <label>Email</label>
                <input type="email" v-model="orderForm.email">
              </div>
              <div class="form-group">
                <label>Комментарий</label>
                <textarea v-model="orderForm.message" rows="4"></textarea>
              </div>
              <button type="submit" class="modal-submit">Отправить заявку</button>
            </form>
          </div>
        </div>
      </section>

      <section class="features">
        <h2>Почему выбирают нас</h2>
        <div class="features-grid">
          <div class="feature">
            <h3>Качество</h3>
            <p>Только сертифицированные материалы</p>
          </div>
          <div class="feature">
            <h3>Опыт</h3>
            <p>Более 10 лет на рынке</p>
          </div>
          <div class="feature">
            <h3>Цены</h3>
            <p>Конкурентные цены и скидки</p>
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
import { store } from '../../stores'
import { ref } from 'vue'

const appStore = store()
const showOrderForm = ref(false)

const orderForm = ref({
  name: '',
  phone: '',
  email: '',
  message: ''
})

const sendOrder = () => {
  appStore.addOrder(orderForm.value)
  alert('✅ Заявка успешно отправлена! Администратор свяжется с вами в ближайшее время.')
  showOrderForm.value = false
  orderForm.value = { name: '', phone: '', email: '', message: '' }
}
</script>

<style scoped>
.home {
  font-family: 'Inter', sans-serif;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.main {
  flex: 1;
  min-height: auto;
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
  min-height: 50vh;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  background: linear-gradient(135deg, #2c3e50 0%, #b24040 100%);
  color: white;
}

.hero-center {
  max-width: 800px;
  padding: 2rem;
}

.hero-big {
  font-family: 'Kurale', serif;
  font-size: 8rem;
  font-weight: 700;
  letter-spacing: 30px;
  margin: 0 0 1rem 0;
  text-shadow: 0 5px 25px rgba(0,0,0,0.3);
  animation: fadeUp 1s ease-out;
}

.hero-sub {
  font-size: 1.4rem;
  opacity: 0.9;
  margin-bottom: 3rem;
  animation: fadeUp 1.2s ease-out;
}

.hero-button {
  background: white;
  color: #b24040;
  border: none;
  padding: 1.2rem 3rem;
  font-size: 1.2rem;
  font-weight: 600;
  border-radius: 50px;
  cursor: pointer;
  transition: all 0.3s;
  animation: fadeUp 1.4s ease-out;
}

.hero-button:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 30px rgba(0,0,0,0.2);
}

.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0,0,0,0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  animation: fadeIn 0.3s ease-out;
}

.modal {
  background: white;
  border-radius: 15px;
  padding: 2rem;
  width: 90%;
  max-width: 500px;
  animation: slideUp 0.3s ease-out;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
}

.modal-header h3 {
  margin: 0;
  color: #b24040;
  font-family: 'Kurale', serif;
  font-size: 1.5rem;
}

.modal-close {
  background: none;
  border: none;
  font-size: 2rem;
  cursor: pointer;
  color: #999;
  line-height: 1;
}

.form-group {
  margin-bottom: 1rem;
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
  border-radius: 8px;
  font-size: 1rem;
}

.form-group input:focus,
.form-group textarea:focus {
  outline: none;
  border-color: #b24040;
}

.modal-submit {
  width: 100%;
  background: #b24040;
  color: white;
  border: none;
  padding: 1rem;
  font-size: 1.1rem;
  border-radius: 8px;
  cursor: pointer;
  margin-top: 1rem;
}

.modal-submit:hover {
  background: #8d3333;
}

@keyframes fadeUp {
  from {
    opacity: 0;
    transform: translateY(40px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.hero-placeholder {
  width: 100%;
  height: 350px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.hero-icon {
  font-size: 4rem;
  margin-bottom: 1rem;
}

.hero-image-custom {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 0;
}

.hero-text {
  font-size: 1.3rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.hero-title {
  font-family: 'Kurale', serif;
  font-size: 3rem;
  color: #333;
  margin-bottom: 1rem;
}

.hero-subtitle {
  font-size: 1.2rem;
  color: #666;
  margin-bottom: 2rem;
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

.features {
  max-width: 1200px;
  margin: 0 auto;
  padding: 4rem 2rem;
}

.features h2 {
  text-align: center;
  font-family: 'Kurale', serif;
  color: #333;
  margin-bottom: 3rem;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
}

.feature {
  background: white;
  padding: 2rem;
  border-radius: 10px;
  text-align: center;
  box-shadow: 0 5px 15px rgba(0,0,0,0.1);
}

.feature h3 {
  color: #b24040;
  margin-bottom: 1rem;
  font-size: 1.5rem;
}

.feature p {
  color: #666;
  line-height: 1.6;
}

.footer {
  background: #333;
  color: white;
  text-align: center;
  padding: 1rem 0;
}
</style>