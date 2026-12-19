import 'dotenv/config'
import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'
import { fileURLToPath } from 'node:url'
import { initDatabase, mapProductRow, pool } from '../../packages/database/db.mjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const PORT = Number(process.env.PORT || 4000)
const UPLOADS_DIR = path.join(__dirname, 'uploads')

const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@dragontechsolutions.com'
const ADMIN_PASS = process.env.ADMIN_PASS || 'dragon2026'
const ADMIN_TOKEN = process.env.ADMIN_TOKEN || 'dts-admin-session-2026'

const VALID_CATEGORIES = new Set(['Switches', 'Wireless', 'Routers', 'Gateways', 'Accessories'])

fs.mkdirSync(UPLOADS_DIR, { recursive: true })

function sendJson(res, status, payload) {
  res.writeHead(status, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PATCH, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, x-admin-token',
  })
  res.end(JSON.stringify(payload))
}

function parseBody(req) {
  return new Promise((resolve, reject) => {
    let body = ''
    req.on('data', (chunk) => {
      body += chunk
      if (body.length > 10 * 1024 * 1024) {
        reject(new Error('Payload too large (max 10MB)'))
      }
    })
    req.on('end', () => {
      try {
        resolve(body ? JSON.parse(body) : {})
      } catch {
        reject(new Error('Invalid JSON payload'))
      }
    })
    req.on('error', reject)
  })
}

function saveBase64Image(dataUrl) {
  const match = /^data:(image\/(?:png|jpeg|jpg|webp));base64,(.+)$/i.exec(dataUrl || '')
  if (!match) {
    throw new Error('Only PNG, JPEG, and WebP images are allowed')
  }
  const mime = match[1].toLowerCase()
  const ext = mime === 'image/png' ? 'png' : mime === 'image/webp' ? 'webp' : 'jpg'
  const buffer = Buffer.from(match[2], 'base64')
  if (buffer.length > 5 * 1024 * 1024) {
    throw new Error('Image exceeds 5MB limit')
  }
  const filename = `prod-${Date.now()}-${crypto.randomBytes(4).toString('hex')}.${ext}`
  fs.writeFileSync(path.join(UPLOADS_DIR, filename), buffer)
  return `http://localhost:${PORT}/uploads/${filename}`
}

function deleteUploadIfLocal(imageUrl) {
  if (!imageUrl || !imageUrl.includes('/uploads/')) return
  const filename = imageUrl.split('/uploads/')[1]
  if (!filename || filename.includes('..')) return
  const fullPath = path.join(UPLOADS_DIR, filename)
  if (fs.existsSync(fullPath)) {
    try {
      fs.unlinkSync(fullPath)
    } catch {
      // ignore cleanup errors
    }
  }
}

function requireAuth(req, res) {
  const token = req.headers['x-admin-token']
  if (token !== ADMIN_TOKEN) {
    sendJson(res, 401, { error: 'Unauthorized: valid admin session required' })
    return false
  }
  return true
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || '/', `http://localhost:${PORT}`)
  const pathname = url.pathname

  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PATCH, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, x-admin-token',
    })
    res.end()
    return
  }

  // Serve uploaded product images
  if (req.method === 'GET' && pathname.startsWith('/uploads/')) {
    const filename = path.basename(pathname)
    const filePath = path.join(UPLOADS_DIR, filename)
    if (!fs.existsSync(filePath)) {
      res.writeHead(404)
      res.end('Not found')
      return
    }
    const ext = path.extname(filename).toLowerCase()
    const contentType =
      ext === '.png' ? 'image/png' : ext === '.webp' ? 'image/webp' : 'image/jpeg'
    res.writeHead(200, {
      'Content-Type': contentType,
      'Access-Control-Allow-Origin': '*',
      'Cache-Control': 'public, max-age=31536000',
    })
    fs.createReadStream(filePath).pipe(res)
    return
  }

  // Health check
  if (req.method === 'GET' && pathname === '/api/health') {
    try {
      await pool.query('SELECT 1')
      sendJson(res, 200, { ok: true, database: 'postgresql' })
    } catch (err) {
      sendJson(res, 503, { ok: false, database: 'disconnected', error: err.message })
    }
    return
  }

  // Admin Login
  if (req.method === 'POST' && pathname === '/api/auth/login') {
    try {
      const { email, password } = await parseBody(req)
      if (email === ADMIN_EMAIL && password === ADMIN_PASS) {
        sendJson(res, 200, { token: ADMIN_TOKEN, user: { email: ADMIN_EMAIL, role: 'Admin' } })
      } else {
        sendJson(res, 401, { error: 'Invalid admin credentials' })
      }
    } catch (err) {
      sendJson(res, 400, { error: err.message })
    }
    return
  }

  // GET /api/products (Public)
  if (req.method === 'GET' && pathname === '/api/products') {
    try {
      const cat = url.searchParams.get('category')
      const q = (url.searchParams.get('q') || '').trim()

      const conditions = []
      const params = []

      if (cat && cat !== 'All') {
        params.push(cat)
        conditions.push(`category = $${params.length}`)
      }
      if (q) {
        params.push(`%${q}%`)
        conditions.push(
          `(name ILIKE $${params.length} OR description ILIKE $${params.length} OR category ILIKE $${params.length})`
        )
      }

      const where = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : ''
      const { rows } = await pool.query(
        `SELECT id, category, name, description, image_url, created_at, updated_at
         FROM products ${where}
         ORDER BY created_at DESC`,
        params
      )
      sendJson(res, 200, { products: rows.map(mapProductRow) })
    } catch (err) {
      sendJson(res, 500, { error: `Database error: ${err.message}` })
    }
    return
  }

  // POST /api/products (Protected)
  if (req.method === 'POST' && pathname === '/api/products') {
    if (!requireAuth(req, res)) return
    try {
      const { category, name, description, imageData } = await parseBody(req)
      if (!VALID_CATEGORIES.has(category)) {
        sendJson(res, 400, { error: 'Invalid product category' })
        return
      }
      if (!name || !String(name).trim()) {
        sendJson(res, 400, { error: 'Product name is required' })
        return
      }
      if (!description || !String(description).trim()) {
        sendJson(res, 400, { error: 'Product description is required' })
        return
      }
      if (!imageData) {
        sendJson(res, 400, { error: 'Product image is required' })
        return
      }

      const imageUrl = saveBase64Image(imageData)
      const id = crypto.randomUUID()
      const { rows } = await pool.query(
        `INSERT INTO products (id, category, name, description, image_url)
         VALUES ($1, $2, $3, $4, $5)
         RETURNING id, category, name, description, image_url, created_at, updated_at`,
        [id, category, String(name).trim(), String(description).trim(), imageUrl]
      )
      sendJson(res, 201, { product: mapProductRow(rows[0]) })
    } catch (err) {
      sendJson(res, 400, { error: err.message })
    }
    return
  }

  // PATCH /api/products/:id (Protected)
  if (req.method === 'PATCH' && pathname.startsWith('/api/products/')) {
    if (!requireAuth(req, res)) return
    const id = pathname.replace('/api/products/', '')
    try {
      const existing = await pool.query('SELECT * FROM products WHERE id = $1', [id])
      if (existing.rows.length === 0) {
        sendJson(res, 404, { error: 'Product not found' })
        return
      }
      const current = existing.rows[0]
      const body = await parseBody(req)

      if (body.category && !VALID_CATEGORIES.has(body.category)) {
        sendJson(res, 400, { error: 'Invalid product category' })
        return
      }

      let nextImageUrl = current.image_url
      if (body.imageData) {
        nextImageUrl = saveBase64Image(body.imageData)
        deleteUploadIfLocal(current.image_url)
      }

      const { rows } = await pool.query(
        `UPDATE products
         SET category = $1, name = $2, description = $3, image_url = $4, updated_at = NOW()
         WHERE id = $5
         RETURNING id, category, name, description, image_url, created_at, updated_at`,
        [
          body.category ?? current.category,
          body.name !== undefined ? String(body.name).trim() : current.name,
          body.description !== undefined ? String(body.description).trim() : current.description,
          nextImageUrl,
          id,
        ]
      )
      sendJson(res, 200, { product: mapProductRow(rows[0]) })
    } catch (err) {
      sendJson(res, 400, { error: err.message })
    }
    return
  }

  // DELETE /api/products/:id (Protected)
  if (req.method === 'DELETE' && pathname.startsWith('/api/products/')) {
    if (!requireAuth(req, res)) return
    const id = pathname.replace('/api/products/', '')
    try {
      const { rows } = await pool.query(
        'DELETE FROM products WHERE id = $1 RETURNING image_url',
        [id]
      )
      if (rows.length === 0) {
        sendJson(res, 404, { error: 'Product not found' })
        return
      }
      deleteUploadIfLocal(rows[0].image_url)
      sendJson(res, 200, { deleted: true, id })
    } catch (err) {
      sendJson(res, 500, { error: err.message })
    }
    return
  }

  sendJson(res, 404, { error: 'Endpoint not found' })
})

initDatabase()
  .then(() => {
    console.log('PostgreSQL connected & products schema ready.')
  })
  .catch((err) => {
    console.error('Warning: PostgreSQL connection failed on startup:', err.message)
    console.error('Set DATABASE_URL in .env and restart `npm run dev:api`.')
  })
  .finally(() => {
    server.listen(PORT, () => {
      console.log(`Dragon TechSolutions Products API (PostgreSQL) running at http://localhost:${PORT}`)
    })
  })
