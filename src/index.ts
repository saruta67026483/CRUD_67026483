import { Hono } from 'hono'
import { serve } from '@hono/node-server'
import roleRoute from './routes/roles.js'

const app = new Hono()

app.get('/', (c) => {
  return c.text('Hello World')
})

app.route('/api/roles', roleRoute)

serve({
  fetch: app.fetch,
  port: 3000
})

console.log('Server running on http://localhost:3000')