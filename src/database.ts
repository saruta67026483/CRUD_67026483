import Database from 'better-sqlite3'

const db = new Database('database.db')

// สร้าง table ถ้ายังไม่มี
db.prepare(`
  CREATE TABLE IF NOT EXISTS roles (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL
  )
`).run()

export default db