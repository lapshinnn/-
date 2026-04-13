import { defineStore } from 'pinia'

export const store = defineStore('main', {
  state: () => ({
    user: null as any,
    products: [] as any[],
    categories: [] as any[],
    cart: [] as any[],
    orders: [] as any[],
    // ❗❗❗ СОХРАНЯЕМ КАРТИНКИ ЗДЕСЬ НАВСЕГДА ❗❗❗
    siteSettings: {
      homepageTitle: 'Строительный магазин "Лидер"',
      homepageSubtitle: 'Качественные материалы для вашего дома',
      heroImage: null,
      services: [
        { name: 'Кирпич и блоки', description: 'Керамический, силикатный, газобетонные блоки', icon: '🧱', image: '/images/brick.jpg.jpg' },
        { name: 'Цемент и сухие смеси', description: 'Цемент, штукатурки, шпаклевки, клеи', icon: '🏗️', image: '/images/cement.jpg.png' },
        { name: 'Металлопрокат', description: 'Арматура, профнастил, трубы, листы', icon: '⚙️', image: '/images/metal.jpg.jpg' },
        { name: 'Древесные материалы', description: 'Доска, фанера, ДСП, ОСБ плиты', icon: '🪵', image: '/images/wood.jpg.jpg' },
        { name: 'Краски и лаки', description: 'Краски, грунтовки, эмали, лаки всех видов', icon: '🎨', image: '/images/paint.jpg.jpg' },
        { name: 'Электрика', description: 'Провода, розетки, выключатели, осветительные приборы', icon: '💡', image: '/images/electric.jpg.jpg' },
        { name: 'Потолки', description: 'Натяжные потолки, гипсокартон, профили, подвесные системы', icon: '🏠', image: '/images/ceiling.jpg.jpg' }
      ],
      aboutPage: {
        title: 'О компании ООО "Лидер"',
        subtitle: 'Более 10 лет на рынке строительных материалов',
        historyText: 'ООО "Лидер" была основана в 2013 году с целью предоставления качественных строительных материалов жителям Владимира и области. За это время мы зарекомендовали себя как надежный партнер для частных застройщиков и крупных строительных компаний.'
      },
      servicesPage: {
        title: 'Наши услуги',
        subtitle: 'Полный спектр услуг для строительства и ремонта'
      },
      contactsPage: {
        title: 'Контакты',
        subtitle: 'Свяжитесь с нами удобным для вас способом',
        address: '600000, Россия, Владимир, ул. Большая Московская, 12',
        phone1: '+7 (4922) 12-34-56',
        phone2: '+7 (900) 123-45-67',
        email1: 'info@lider-vladimir.ru',
        email2: 'zakaz@lider-vladimir.ru',
        workHours: 'Пн-Пт: 8:00 - 19:00\nСб: 9:00 - 16:00\nВс: выходной'
      }
    }
  }),
  actions: {
    login (user: any) {
      this.user = user
    },

    isAdmin () {
      return this.user && this.user.role === 'admin'
    },
    logout () {
      this.user = null
    },
    setProducts (products: any[]) {
      this.products = products
    },
    setCategories (categories: any[]) {
      this.categories = categories
    },
    addToCart (product: any, quantity: number) {
      const existingItem = this.cart.find((item: any) => item.product.id === product.id)
      if (existingItem) {
        existingItem.quantity += quantity
      } else {
        this.cart.push({ product, quantity })
      }
    },
    removeFromCart (productId: string) {
      this.cart = this.cart.filter((item: any) => item.product.id !== productId)
    },
    updateSiteSettings (settings: any) {
      this.siteSettings = { ...this.siteSettings, ...settings }
      
      try {
        localStorage.setItem('siteSettings', JSON.stringify(this.siteSettings))
        console.log('✅ Настройки успешно сохранены в localStorage')
      } catch (e) {
        console.error('❌ Ошибка сохранения в localStorage:', e)
        alert('⚠️ Не удалось сохранить настройки. Слишком большие картинки, попробуйте уменьшить размер.')
      }
    },
    loadSiteSettings () {
      // ✅ КАРТИНКИ БУДУТ ВСЕГДА! НИКОГДА НЕ БУДУТ ПРОПАДАТЬ
      try {
        const saved = localStorage.getItem('siteSettings')
        if (saved) {
          const parsed = JSON.parse(saved)
          // ❗❗❗ ВСЕГДА ПЕРЕЗАПИСЫВАЕМ УСЛУГИ ИЗ ЗНАЧЕНИЙ ПО УМОЛЧАНИЮ ❗❗❗
          parsed.services = this.$state.siteSettings.services
          this.siteSettings = { ...this.siteSettings, ...parsed }
        }
      } catch (e) {
        console.log('✅ Используются стандартные настройки с картинками')
      }
    },
    addOrder (order: any) {
      const newOrder = {
        id: Date.now(),
        ...order,
        createdAt: new Date().toLocaleString('ru-RU'),
        status: 'new'
      }
      this.orders.unshift(newOrder)
      
      try {
        localStorage.setItem('orders', JSON.stringify(this.orders))
      } catch (e) {
        console.error('❌ Ошибка сохранения заявки')
      }
    },
    loadOrders () {
      try {
        const saved = localStorage.getItem('orders')
        if (saved) {
          this.orders = JSON.parse(saved)
        }
      } catch (e) {
        console.error('❌ Ошибка загрузки заявок')
      }
    },
    updateOrderStatus (orderId: number, status: string) {
      const order = this.orders.find(o => o.id === orderId)
      if (order) {
        order.status = status
        localStorage.setItem('orders', JSON.stringify(this.orders))
      }
    }
  }
})