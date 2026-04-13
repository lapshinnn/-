<template>
  <div class="admin">
    <header class="header">
      <nav class="nav">
        <div class="nav-brand">ООО "Лидер" - Админ панель</div>
        <ul class="nav-menu">
          <li><router-link to="/">Главная</router-link></li>
          <li><router-link to="/services">Услуги</router-link></li>
          <li><a href="#" @click.prevent="logout">Выйти</a></li>
        </ul>
      </nav>
    </header>

    <main class="main">
      <section class="hero">
        <h1 class="hero-title">Управление сайтом</h1>
        <p class="hero-subtitle">Редактирование контента сайта</p>
      </section>

      <section class="admin-content">
        <div class="container">

          <div class="admin-section">
            <h2>Главная страница</h2>
            <div class="form-group">
              <label>Заголовок главной страницы</label>
              <input v-model="title" type="text">
            </div>
            <div class="form-group">
              <label>Подзаголовок главной страницы</label>
              <input v-model="subtitle" type="text">
            </div>

            <div class="form-group">
              <label>Изображение на главной</label>
              <input type="file" accept="image/*" @change="handleImageUpload">
              <div v-if="heroImagePreview" class="image-preview">
                <img :src="heroImagePreview" alt="Предпросмотр">
                <button @click="removeImage" class="btn-remove">✕ Удалить изображение</button>
              </div>
              <p class="hint">Выберите картинку которая будет отображаться вместо эмодзи 🏗️</p>
            </div>
          </div>

          <div class="admin-section">
            <h2>Услуги</h2>
            <div v-for="(service, index) in services" :key="index" class="service-edit">
              <div class="form-group">
                <label>Название услуги {{ index + 1 }}</label>
                <input v-model="services[index].name" type="text">
              </div>
              <div class="form-group">
                <label>Описание</label>
                <input v-model="services[index].description" type="text">
              </div>
              <div class="form-group">
                <label>Иконка (emoji)</label>
                <input v-model="services[index].icon" type="text" maxlength="2">
              </div>

              <div class="form-group">
                <label>Картинка для услуги</label>
                <input type="file" accept="image/*" @change="handleServiceImageUpload($event, index)">
                <div v-if="services[index].image" class="image-preview">
                  <img :src="services[index].image" alt="Предпросмотр">
                  <button @click="removeServiceImage(index)" class="btn-remove">✕ Удалить картинку</button>
                </div>
              </div>
              <button @click="removeService(index)" class="btn-delete">🗑️ Удалить эту услугу</button>
            </div>

            <button @click="addNewService" class="btn-add">➕ Добавить новую услугу</button>
          </div>

          <div class="admin-section">
            <h2>📋 Заявки от пользователей</h2>
            
            <div v-if="appStore.orders.length === 0" style="text-align: center; color: #666; padding: 2rem;">
              Пока нет ни одной заявки
            </div>
            
            <div v-else>
              <div v-for="order in appStore.orders" :key="order.id" class="order-item" :class="{ 'order-new': order.status === 'new' }">
                <div class="order-header">
                  <div>
                    <strong>{{ order.name }}</strong>
                    <span v-if="order.status === 'new'" class="order-badge">НОВАЯ</span>
                  </div>
                  <div class="order-date">{{ order.createdAt }}</div>
                </div>
                <div class="order-details">
                  <p>📞 Телефон: {{ order.phone }}</p>
                  <p v-if="order.email">📧 Email: {{ order.email }}</p>
                  <p v-if="order.message">💬 Сообщение: {{ order.message }}</p>
                </div>
                <div v-if="order.status === 'new'" style="text-align: right; margin-top: 1rem;">
                  <button @click="markAsProcessed(order.id)" class="btn-process">✓ Отметить как обработанную</button>
                </div>
              </div>
            </div>
          </div>

          <button @click="resetAllSettings" class="btn-reset">🗑️ Сбросить все настройки</button>
          <button @click="saveSettings" class="btn-primary btn-save">💾 Сохранить изменения</button>
          <div v-if="saved" class="success-message">✅ Изменения сохранены успешно!</div>

        </div>
      </section>
    </main>

    <footer class="footer">
      <p>&copy; 2024 ООО "Лидер". Все права защищены.</p>
    </footer>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { store } from '../../stores'

const router = useRouter()
const appStore = store()

const title = ref('')
const subtitle = ref('')
const services = ref([])
const saved = ref(false)
const heroImagePreview = ref(null)
const newHeroImage = ref(null)

onMounted(() => {
  title.value = appStore.siteSettings.homepageTitle
  subtitle.value = appStore.siteSettings.homepageSubtitle
  services.value = JSON.parse(JSON.stringify(appStore.siteSettings.services))
  heroImagePreview.value = appStore.siteSettings.heroImage
  appStore.loadOrders()
})

const handleImageUpload = (e) => {
  const file = e.target.files[0]
  if (file) {
    const reader = new FileReader()
    reader.onload = (event) => {
      heroImagePreview.value = event.target.result
      newHeroImage.value = event.target.result
    }
    reader.readAsDataURL(file)
  }
}

const removeImage = () => {
  heroImagePreview.value = null
  newHeroImage.value = null
}

const handleServiceImageUpload = (e, index) => {
  const file = e.target.files[0]
  if (file) {
    const reader = new FileReader()
    reader.onload = (event) => {
      services.value[index].image = event.target.result
    }
    reader.readAsDataURL(file)
  }
}

const removeServiceImage = (index) => {
  services.value[index].image = null
}

const removeService = (index) => {
  if (confirm('Вы действительно хотите удалить эту услугу?')) {
    services.value.splice(index, 1)
  }
}

const addNewService = () => {
  services.value.push({
    name: 'Новая услуга',
    description: 'Описание новой услуги',
    icon: '✅',
    image: null
  })
}

const resetAllSettings = () => {
  if (confirm('Вы действительно хотите сбросить все настройки по умолчанию?')) {
    localStorage.removeItem('siteSettings')
    location.reload()
  }
}

const saveSettings = () => {
  const settings = {
    homepageTitle: title.value,
    homepageSubtitle: subtitle.value,
    services: services.value
  }

  if (newHeroImage.value !== null) {
    settings.heroImage = newHeroImage.value
  }

  appStore.updateSiteSettings(settings)
  saved.value = true
  setTimeout(() => saved.value = false, 3000)
}

const markAsProcessed = (orderId) => {
  appStore.updateOrderStatus(orderId, 'processed')
}

const logout = () => {
  appStore.logout()
  router.push('/')
}
</script>

<style scoped>
.admin {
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

.hero-subtitle {
  font-size: 1.2rem;
  color: #666;
  margin-bottom: 2rem;
}

.admin-content {
  max-width: 900px;
  margin: 0 auto;
  padding: 4rem 2rem;
}

.admin-section {
  background: white;
  padding: 2rem;
  border-radius: 10px;
  margin-bottom: 2rem;
  box-shadow: 0 5px 15px rgba(0,0,0,0.1);
}

.admin-section h2 {
  color: #b24040;
  margin-bottom: 1.5rem;
  font-family: 'Kurale', serif;
}

.service-edit {
  padding: 1.5rem;
  margin-bottom: 1.5rem;
  background: #f9f9f9;
  border-radius: 8px;
  border-left: 4px solid #b24040;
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

.btn-save {
  width: 100%;
  font-size: 1.2rem;
  font-weight: 600;
  padding: 1.2rem;
}

.btn-reset {
  width: 100%;
  background: #6c757d;
  color: white;
  border: none;
  padding: 1rem;
  border-radius: 5px;
  cursor: pointer;
  margin-bottom: 1rem;
}

.btn-reset:hover {
  background: #5a6268;
}

.success-message {
  margin-top: 1.5rem;
  padding: 1rem;
  background: #d4edda;
  color: #155724;
  border-radius: 5px;
  text-align: center;
  font-weight: 500;
}

.image-preview {
  margin-top: 1rem;
  padding: 1rem;
  background: #f9f9f9;
  border-radius: 8px;
}

.image-preview img {
  max-width: 100%;
  max-height: 200px;
  border-radius: 5px;
  margin-bottom: 1rem;
}

.btn-remove {
  background: #dc3545;
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 5px;
  cursor: pointer;
}

.btn-delete {
  width: 100%;
  background: #dc3545;
  color: white;
  border: none;
  padding: 0.75rem;
  border-radius: 5px;
  cursor: pointer;
  margin-top: 0.5rem;
}

.btn-delete:hover {
  background: #c82333;
}

.btn-add {
  width: 100%;
  background: #28a745;
  color: white;
  border: none;
  padding: 1rem;
  border-radius: 5px;
  cursor: pointer;
  margin-bottom: 1.5rem;
  font-size: 1rem;
}

.btn-add:hover {
  background: #218838;
}

.order-item {
  background: #f9f9f9;
  border-radius: 8px;
  padding: 1.5rem;
  margin-bottom: 1rem;
  border-left: 4px solid #ddd;
}

.order-new {
  border-left: 4px solid #28a745;
  background: #f0fff4;
}

.order-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}

.order-badge {
  background: #28a745;
  color: white;
  padding: 0.25rem 0.75rem;
  border-radius: 20px;
  font-size: 0.8rem;
  margin-left: 1rem;
}

.order-date {
  color: #666;
  font-size: 0.9rem;
}

.order-details p {
  margin: 0.5rem 0;
  color: #333;
}

.btn-process {
  background: #007bff;
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 5px;
  cursor: pointer;
}

.btn-process:hover {
  background: #0056b3;
}

.hint {
  font-size: 0.875rem;
  color: #666;
  margin-top: 0.5rem;
}

.footer {
  background: #333;
  color: white;
  text-align: center;
  padding: 1rem 0;
}
</style>