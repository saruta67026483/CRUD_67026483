import { Hono } from 'hono'
import db from '../database.js'

const roleRoute = new Hono()

// READ ALL
roleRoute.get('/', (c) => {
  const roles = db.prepare(`
    SELECT * FROM roles
  `).all()

  return c.json({
    message: "All roles",
    data: roles
  })
})


// CREATE
roleRoute.post('/', async (c) => {
  const body = await c.req.json()
  const { name } = body

  const result = db.prepare(`
    INSERT INTO roles (name)
    VALUES (?)
  `).run(name)

  return c.json({
    message: "Role created",
    id: result.lastInsertRowid
  })
})

// READ ONE
roleRoute.get('/:id', (c) => {
  const id = c.req.param('id')

  const role = db.prepare(`
    SELECT * FROM roles WHERE id = ?
  `).get(id)

  if (!role) {
    return c.json({ message: "Role not found" }, 404)
  }

  return c.json(role)
})

// UPDATE
roleRoute.put('/:id', async (c) => {
  const id = c.req.param('id')
  const body = await c.req.json()
  const { name } = body

  const result = db.prepare(`
    UPDATE roles SET name = ? WHERE id = ?
  `).run(name, id)

  if (result.changes === 0) {
    return c.json({ message: "Role not found" }, 404)
  }

  return c.json({ message: "Role updated" })
})

// DELETE
roleRoute.delete('/:id', (c) => {
  const id = c.req.param('id')

  const result = db.prepare(`
    DELETE FROM roles WHERE id = ?
  `).run(id)

  if (result.changes === 0) {
    return c.json({ message: "Role not found" }, 404)
  }

  return c.json({ message: "Role deleted" })
})






export default roleRoute