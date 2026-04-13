<template>
  <div class="about">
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
      <section class="hero" :style="{ background: 'linear-gradient(rgba(0,0,0,0.35), rgba(0,0,0,0.35)), url(/images/about.jpg.png)', backgroundSize: 'cover', backgroundPosition: 'center' }">
        <h1 class="hero-title">{{ appStore.siteSettings.aboutPage.title }}</h1>
        <p class="hero-subtitle">{{ appStore.siteSettings.aboutPage.subtitle }}</p>
      </section>

      <section class="about-content">
        <div class="container">
          <h2>Наша история</h2>
          <p>{{ appStore.siteSettings.aboutPage.historyText }}</p>

          <h2>Наши преимущества</h2>
          <div class="advantages">
            <div class="advantage">
              <h3>Широкий ассортимент</h3>
              <p>Более 5000 наименований товаров от ведущих производителей</p>
            </div>
            <div class="advantage">
              <h3>Конкурентные цены</h3>
              <p>Прямые поставки от производителей без посредников</p>
            </div>
            <div class="advantage">
              <h3>Профессиональный подход</h3>
              <p>Опытные консультанты помогут с выбором материалов</p>
            </div>
          </div>

          <h2>Наши ценности</h2>
          <div class="values">
            <div class="value">
              <h3>Качество</h3>
              <p>Мы работаем только с проверенными поставщиками</p>
            </div>
            <div class="value">
              <h3>Надежность</h3>
              <p>Гарантия на все товары и услуги</p>
            </div>
            <div class="value">
              <h3>Ответственность</h3>
              <p>Индивидуальный подход к каждому клиенту</p>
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
.about {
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

.about-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 4rem 2rem;
}

.container h2 {
  font-family: 'Kurale', serif;
  color: #333;
  margin-bottom: 2rem;
}

.container p {
  color: #666;
  line-height: 1.6;
  margin-bottom: 2rem;
}

.advantages, .values {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin-bottom: 3rem;
}

.advantage, .value {
  background: white;
  padding: 2rem;
  border-radius: 10px;
  box-shadow: 0 5px 15px rgba(0,0,0,0.1);
}

.advantage h3, .value h3 {
  color: #b24040;
  margin-bottom: 1rem;
  font-size: 1.3rem;
}

.advantage p, .value p {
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