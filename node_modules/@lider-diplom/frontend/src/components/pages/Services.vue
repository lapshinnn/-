<template>
  <div class="services">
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
      <section class="hero" :style="{ background: 'linear-gradient(rgba(0,0,0,0.35), rgba(0,0,0,0.35)), url(/images/uslugi.jpg.png)', backgroundSize: 'cover', backgroundPosition: 'center' }">
        <h1 class="hero-title">{{ appStore.siteSettings.servicesPage.title }}</h1>
        <p class="hero-subtitle">{{ appStore.siteSettings.servicesPage.subtitle }}</p>
      </section>

      <section class="services-content">
        <div class="container">
          <h2>Строительные материалы</h2>
            <div class="materials-grid">
              <div class="material" v-for="(service, index) in appStore.siteSettings.services" :key="index">
                <div class="material-preview">
                  <img :src="service.image" :alt="service.name" class="service-image" />
                </div>
                <h3>{{ service.name }}</h3>
                <p>{{ service.description }}</p>
              </div>
            </div>

          <h2>Дополнительные услуги</h2>
          <div class="services-grid">
            <div class="service">
              <h3>Доставка</h3>
              <p>Быстрая доставка по Владимиру и области</p>
            </div>
            <div class="service">
              <h3>Консультации</h3>
              <p>Бесплатные консультации по выбору материалов</p>
            </div>
            <div class="service">
              <h3>Резка материалов</h3>
              <p>Нарезка металла и древесины по размеру</p>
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
import { store } from '../../stores'

const appStore = store()
</script>

<style scoped>
.services {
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

.services-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 4rem 2rem;
}

.container h2 {
  font-family: 'Kurale', serif;
  color: #333;
  margin-bottom: 2rem;
}

.materials-grid, .services-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  margin-bottom: 3rem;
}

.material, .service {
  background: white;
  padding: 1.5rem;
  border-radius: 10px;
  text-align: center;
  box-shadow: 0 5px 15px rgba(0,0,0,0.1);
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  opacity: 0;
  transform: translateY(30px);
  animation: cardAppear 0.6s ease-out forwards;
}

.material:nth-child(1) { animation-delay: 0.1s; }
.material:nth-child(2) { animation-delay: 0.2s; }
.material:nth-child(3) { animation-delay: 0.3s; }
.material:nth-child(4) { animation-delay: 0.4s; }
.material:nth-child(5) { animation-delay: 0.5s; }
.material:nth-child(6) { animation-delay: 0.6s; }
.material:nth-child(7) { animation-delay: 0.7s; }

.material:hover {
  transform: translateY(-8px) scale(1.02);
  box-shadow: 0 15px 35px rgba(0,0,0,0.15);
}

@keyframes cardAppear {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.material-preview {
  width: 100%;
  height: 180px;
  border-radius: 8px;
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 4rem;
  background: #f8f9fa;
}

.service-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 8px;
}

.material h3, .service h3 {
  color: #b24040;
  margin-bottom: 1rem;
  font-size: 1.3rem;
}

.material p, .service p {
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