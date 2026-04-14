import fastify from 'fastify'
import cors from '@fastify/cors'
import jwt from '@fastify/jwt'

const server = fastify({ logger: true })

// Register plugins
await server.register(cors, {
  origin: true,
  credentials: true
})

await server.register(jwt, {
  secret: 'lider-diplom-secret-key-2026'
})

// Routes
server.get('/api/health', async () => {
  return { status: 'ok', service: 'LIDER DIPLOM API', version: '1.0.0' }
})

server.get('/api/products', async () => {
  return [
    {
      id: '1',
      name: 'Кирпич керамический М-150',
      description: 'Кирпич полнотелый, размер 250x120x65 мм',
      price: 7.5,
      category: 'Кирпич и блоки',
      image: 'https://example.com/brick.jpg',
      stock: 5000
    },
    {
      id: '2',
      name: 'Цемент ПЦ-400 Д20',
      description: 'Цемент портландцементный 50 кг',
      price: 250,
      category: 'Цемент и сухие смеси',
      image: 'https://example.com/cement.jpg',
      stock: 200
    },
    {
      id: '3',
      name: 'Арматура А3 Д10',
      description: 'Стальная арматура диаметром 10 мм',
      price: 35,
      category: 'Металлопрокат',
      image: 'https://example.com/rebar.jpg',
      stock: 1000
    },
    {
      id: '4',
      name: 'Фанера ФК 1525x1525х4 мм',
      description: 'Фанера влагостойкая',
      price: 280,
      category: 'Древесные материалы',
      image: 'https://example.com/plywood.jpg',
      stock: 150
    }
  ]
})

server.get('/api/orders', async () => {
  return [
    {
      id: 'ORD001',
      customerName: 'Иванов Иван Иванович',
      customerEmail: 'ivanov@example.com',
      total: 1000,
      status: 'processing',
      createdAt: '2024-01-15'
    },
    {
      id: 'ORD002',
      customerName: 'Петров Петр Петрович',
      customerEmail: 'petrov@example.com',
      total: 1750,
      status: 'shipped',
      createdAt: '2024-01-20'
    }
  ]
})

server.get('/api/dashboard/stats', async () => {
  return {
    visitors: 1234,
    messages: 56,
    orders: 23,
    products: 127
  }
})

server.get('/api/dashboard/activity', async () => {
  return [
    {
      type: 'order',
      title: 'Новый заказ',
      description: 'Заказ №12345 на сумму 15 000 ₽',
      time: new Date(Date.now() - 3600000)
    },
    {
      type: 'message',
      title: 'Новое сообщение',
      description: 'От Ивана Иванова',
      time: new Date(Date.now() - 300000)
    },
    {
      type: 'product',
      title: 'Новый товар',
      description: 'Добавлен товар "Кирпич керамический"',
      time: new Date(Date.now() - 10800000)
    }
  ]
})

// Start server
const start = async () => {
  try {
    await server.listen({ port: 3001, host: '0.0.0.0' })
    console.log(`🚀 Server running at http://localhost:3001`)
  } catch (err) {
    server.log.error(err)
    process.exit(1)
  }
}

start()