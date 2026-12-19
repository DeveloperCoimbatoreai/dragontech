import { useCallback, useEffect, useRef, useState } from 'react'
import {
  CheckCircle2,
  ExternalLink,
  ImagePlus,
  Lock,
  LogOut,
  MoreVertical,
  Package,
  Pencil,
  Plus,
  RotateCcw,
  Search,
  Trash2,
  X,
} from 'lucide-react'
import {
  PRODUCT_CATEGORIES,
  type Product,
  type ProductCategory,
} from '../../../packages/types/src/product'

const API_BASE =
  window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
    ? 'http://localhost:4000'
    : ''
const USER_SITE_URL =
  window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
    ? 'http://localhost:5173/products'
    : 'https://dragon.demo5.site/products'
const resolveImg = (url: string) => (url.startsWith('/') ? `${API_BASE}${url}` : url)
const MAX_DESC = 600
const MAX_FILE_BYTES = 5 * 1024 * 1024

interface ToastState {
  message: string
  type: 'success' | 'error'
  actionLabel?: string
  onAction?: () => void
}

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result))
    reader.onerror = () => reject(new Error('Failed to read image file'))
    reader.readAsDataURL(file)
  })
}

export default function App() {
  const [token, setToken] = useState<string | null>(() => sessionStorage.getItem('dts_admin_token'))
  const [loginEmail, setLoginEmail] = useState('admin@dragontechsolutions.com')
  const [loginPassword, setLoginPassword] = useState('dragon2026')
  const [loginError, setLoginError] = useState('')
  const [loggingIn, setLoggingIn] = useState(false)

  const [activeTab, setActiveTab] = useState<'new' | 'manage'>('new')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(false)
  const [apiError, setApiError] = useState('')
  const [toast, setToast] = useState<ToastState | null>(null)

  // Add Product form state
  const [category, setCategory] = useState<ProductCategory>('Switches')
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [imageData, setImageData] = useState<string | null>(null)
  const [imageError, setImageError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  // Manage filter/search state
  const [filterCat, setFilterCat] = useState<'All' | ProductCategory>('All')
  const [searchQuery, setSearchQuery] = useState('')

  // Edit drawer state
  const [editing, setEditing] = useState<Product | null>(null)
  const [editCategory, setEditCategory] = useState<ProductCategory>('Switches')
  const [editName, setEditName] = useState('')
  const [editDesc, setEditDesc] = useState('')
  const [editImageData, setEditImageData] = useState<string | null>(null)
  const [savingEdit, setSavingEdit] = useState(false)

  // Delete confirmation modal state
  const [deleting, setDeleting] = useState<Product | null>(null)

  const showToast = useCallback((next: ToastState) => {
    setToast(next)
    setTimeout(() => {
      setToast((curr) => (curr === next ? null : curr))
    }, 4500)
  }, [])

  const fetchProducts = useCallback(async () => {
    setLoading(true)
    setApiError('')
    try {
      const res = await fetch(`${API_BASE}/api/products`)
      if (!res.ok) throw new Error('Failed to load published products')
      const data = await res.json()
      setProducts(data.products || [])
    } catch (err) {
      setApiError(err instanceof Error ? err.message : 'Unable to reach API')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    if (token) fetchProducts()
  }, [token, fetchProducts])

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoggingIn(true)
    setLoginError('')
    try {
      const res = await fetch(`${API_BASE}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: loginEmail, password: loginPassword }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Login failed')
      sessionStorage.setItem('dts_admin_token', data.token)
      setToken(data.token)
    } catch (err) {
      setLoginError(err instanceof Error ? err.message : 'Login failed')
    } finally {
      setLoggingIn(false)
    }
  }

  const handleLogout = () => {
    sessionStorage.removeItem('dts_admin_token')
    setToken(null)
  }

  const validateAndReadImage = async (file: File, onLoaded: (url: string) => void) => {
    setImageError('')
    if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type)) {
      setImageError('Only PNG, JPEG, or WebP images are supported.')
      return
    }
    if (file.size > MAX_FILE_BYTES) {
      setImageError('Image must be 5MB or smaller.')
      return
    }
    const url = await readFileAsDataUrl(file)
    onLoaded(url)
  }

  const resetForm = () => {
    setCategory('Switches')
    setName('')
    setDescription('')
    setImageData(null)
    setImageError('')
    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  const handlePublish = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !description.trim()) {
      showToast({ message: 'Please fill in product name and description.', type: 'error' })
      return
    }
    if (!imageData) {
      setImageError('Please import a product image before publishing.')
      return
    }

    setSubmitting(true)
    try {
      const res = await fetch(`${API_BASE}/api/products`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-token': token || '',
        },
        body: JSON.stringify({
          category,
          name: name.trim(),
          description: description.trim(),
          imageData,
        }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Failed to publish product')
      setProducts((prev) => [data.product, ...prev])
      resetForm()
      showToast({
        message: `"${data.product.name}" published to ${data.product.category}.`,
        type: 'success',
        actionLabel: 'View Published',
        onAction: () => setActiveTab('manage'),
      })
    } catch (err) {
      showToast({
        message: err instanceof Error ? err.message : 'Failed to publish product',
        type: 'error',
      })
    } finally {
      setSubmitting(false)
    }
  }

  const openEdit = (prod: Product) => {
    setEditing(prod)
    setEditCategory(prod.category)
    setEditName(prod.name)
    setEditDesc(prod.description)
    setEditImageData(null)
    setImageError('')
  }

  const handleSaveEdit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!editing) return
    setSavingEdit(true)
    try {
      const res = await fetch(`${API_BASE}/api/products/${editing.id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-token': token || '',
        },
        body: JSON.stringify({
          category: editCategory,
          name: editName.trim(),
          description: editDesc.trim(),
          ...(editImageData ? { imageData: editImageData } : {}),
        }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Failed to update product')
      setProducts((prev) => prev.map((p) => (p.id === editing.id ? data.product : p)))
      setEditing(null)
      showToast({ message: `Updated "${data.product.name}".`, type: 'success' })
    } catch (err) {
      showToast({
        message: err instanceof Error ? err.message : 'Failed to update product',
        type: 'error',
      })
    } finally {
      setSavingEdit(false)
    }
  }

  const handleConfirmDelete = async () => {
    if (!deleting) return
    const target = deleting
    const snapshot = products
    // Optimistic UI removal
    setProducts((prev) => prev.filter((p) => p.id !== target.id))
    setDeleting(null)

    try {
      const res = await fetch(`${API_BASE}/api/products/${target.id}`, {
        method: 'DELETE',
        headers: { 'x-admin-token': token || '' },
      })
      if (!res.ok) throw new Error('Delete failed on server')
      showToast({ message: `Deleted "${target.name}" cleanly.`, type: 'success' })
    } catch (err) {
      // Rollback on failure
      setProducts(snapshot)
      showToast({
        message: err instanceof Error ? err.message : 'Delete failed, restored product.',
        type: 'error',
      })
    }
  }

  const filteredProducts = products.filter((p) => {
    const matchCat = filterCat === 'All' || p.category === filterCat
    const q = searchQuery.trim().toLowerCase()
    const matchQ =
      !q || p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)
    return matchCat && matchQ
  })

  // =========================================================
  // AUTH GUARD — ADMIN LOGIN SCREEN
  // =========================================================
  if (!token) {
    return (
      <div className="min-h-screen bg-[#060d1a] flex items-center justify-center p-6">
        <div className="w-full max-w-md bg-[#0b152a] border border-white/10 rounded-[12px] p-8 shadow-2xl space-y-6">
          <div className="flex flex-col items-center text-center space-y-3">
            <img
              src="/dragon-logo-dark.png?v=3"
              alt="Dragon TechSolutions"
              className="h-14 w-auto object-contain"
            />
            <div className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-widest text-[#E11D48]">
              <Lock className="w-3.5 h-3.5" />
              <span>ADMIN CONSOLE // PRODUCTS</span>
            </div>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block font-mono-tech text-[11px] uppercase tracking-wider text-slate-400 mb-1.5">
                Admin Email
              </label>
              <input
                type="email"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-[12px] bg-[#060d1a] border border-white/12 text-sm text-white focus:outline-none focus:border-[#E11D48]"
              />
            </div>

            <div>
              <label className="block font-mono-tech text-[11px] uppercase tracking-wider text-slate-400 mb-1.5">
                Password
              </label>
              <input
                type="password"
                required
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-[12px] bg-[#060d1a] border border-white/12 text-sm text-white focus:outline-none focus:border-[#E11D48]"
              />
            </div>

            {loginError && (
              <div className="text-xs text-rose-400 bg-rose-500/10 border border-rose-500/30 rounded-[12px] px-3.5 py-2.5">
                {loginError}
              </div>
            )}

            <button
              type="submit"
              disabled={loggingIn}
              className="btn-crimson w-full py-3.5 rounded-[12px] text-sm cursor-pointer disabled:opacity-60"
            >
              {loggingIn ? 'Authenticating...' : 'Sign In to Admin Panel'}
            </button>
          </form>

          <div className="text-center font-mono-tech text-[10px] text-slate-500">
            LOCAL ADMIN: admin@dragontechsolutions.com / dragon2026
          </div>
        </div>
      </div>
    )
  }

  // =========================================================
  // AUTHENTICATED ADMIN SHELL
  // =========================================================
  return (
    <div className="min-h-screen bg-[#060d1a] text-white flex flex-col lg:flex-row">
      {/* Mobile Compact Header with Ellipsis Button */}
      <header className="lg:hidden sticky top-0 z-40 bg-[#0b152a]/95 backdrop-blur-xl border-b border-white/10 px-4 h-16 flex items-center justify-between">
        <div className="flex items-center">
          <img
            src="/dragon-logo-dark.png?v=3"
            alt="Dragon TechSolutions"
            className="h-10 w-auto object-contain"
          />
        </div>

        <button
          onClick={() => setMobileMenuOpen((o) => !o)}
          aria-label="Open Products Module Menu"
          className="w-10 h-10 rounded-[12px] bg-white/[0.06] border border-white/15 flex items-center justify-center text-white hover:border-[#E11D48] hover:text-[#E11D48] transition-colors cursor-pointer"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <MoreVertical className="w-5 h-5" />}
        </button>
      </header>

      {/* Mobile Side Toast Card (Triggered by Ellipsis Button) */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50">
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="fixed top-20 right-4 z-10 w-72 max-w-[85vw] bg-[#0b152a]/95 backdrop-blur-xl border border-white/15 rounded-[12px] p-4 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
              <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[#E11D48]">
                PRODUCTS MODULE
              </span>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="text-slate-400 hover:text-white cursor-pointer"
                aria-label="Close Menu"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2">
              <button
                onClick={() => {
                  setActiveTab('new')
                  setMobileMenuOpen(false)
                }}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-[12px] text-sm font-medium transition-all cursor-pointer ${
                  activeTab === 'new'
                    ? 'bg-[#E11D48] text-white shadow-[0_0_16px_rgba(225,29,72,0.45)]'
                    : 'text-slate-300 hover:bg-white/[0.06]'
                }`}
              >
                <Plus className="w-4 h-4" />
                <span>Add Product</span>
              </button>

              <button
                onClick={() => {
                  setActiveTab('manage')
                  setMobileMenuOpen(false)
                }}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-[12px] text-sm font-medium transition-all cursor-pointer ${
                  activeTab === 'manage'
                    ? 'bg-[#E11D48] text-white shadow-[0_0_16px_rgba(225,29,72,0.45)]'
                    : 'text-slate-300 hover:bg-white/[0.06]'
                }`}
              >
                <span className="flex items-center gap-3">
                  <Package className="w-4 h-4" />
                  <span>Manage Published</span>
                </span>
                <span className="font-mono-tech text-xs px-2 py-0.5 rounded bg-black/25">
                  {products.length}
                </span>
              </button>
            </div>

            <div className="pt-3 border-t border-white/10 space-y-2">
              <a
                href={USER_SITE_URL}
                target="_blank"
                rel="noreferrer"
                className="w-full flex items-center justify-between px-3.5 py-2 rounded-[12px] bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-xs font-mono-tech uppercase tracking-wider text-slate-300"
              >
                <span>Open User Site</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#E11D48]" />
              </a>

              <button
                onClick={() => {
                  setMobileMenuOpen(false)
                  handleLogout()
                }}
                className="w-full flex items-center gap-2.5 px-3.5 py-2 rounded-[12px] text-xs font-mono-tech uppercase tracking-wider text-slate-400 hover:text-rose-400 cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:w-72 bg-[#0b152a] border-r border-white/10 p-6 flex-col justify-between shrink-0">
        <div className="space-y-8">
          <div className="flex items-center justify-between">
            <img
              src="/dragon-logo-dark.png?v=3"
              alt="Dragon TechSolutions"
              className="h-12 w-auto object-contain"
            />
            <span className="font-mono-tech text-[10px] px-2 py-0.5 rounded-[12px] bg-[#E11D48]/15 text-[#E11D48] border border-[#E11D48]/35">
              ADMIN
            </span>
          </div>

          <div className="space-y-2">
            <div className="font-mono-tech text-[10px] uppercase tracking-widest text-slate-500 px-2 mb-2">
              PRODUCTS MODULE
            </div>
            <button
              onClick={() => setActiveTab('new')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-[12px] text-sm font-medium transition-all cursor-pointer ${
                activeTab === 'new'
                  ? 'bg-[#E11D48] text-white shadow-[0_0_18px_rgba(225,29,72,0.45)]'
                  : 'text-slate-300 hover:bg-white/[0.05]'
              }`}
            >
              <Plus className="w-4 h-4" />
              <span>Add Product</span>
            </button>

            <button
              onClick={() => setActiveTab('manage')}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-[12px] text-sm font-medium transition-all cursor-pointer ${
                activeTab === 'manage'
                  ? 'bg-[#E11D48] text-white shadow-[0_0_18px_rgba(225,29,72,0.45)]'
                  : 'text-slate-300 hover:bg-white/[0.05]'
              }`}
            >
              <span className="flex items-center gap-3">
                <Package className="w-4 h-4" />
                <span>Manage Published</span>
              </span>
              <span className="font-mono-tech text-xs px-2 py-0.5 rounded bg-black/25">
                {products.length}
              </span>
            </button>
          </div>
        </div>

        <div className="pt-6 mt-6 border-t border-white/10 space-y-2.5">
          <a
            href={USER_SITE_URL}
            target="_blank"
            rel="noreferrer"
            className="w-full flex items-center justify-between px-4 py-2.5 rounded-[12px] bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-xs font-mono-tech uppercase tracking-wider text-slate-300"
          >
            <span>Open User Site</span>
            <ExternalLink className="w-3.5 h-3.5 text-[#E11D48]" />
          </a>

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2.5 px-4 py-2.5 rounded-[12px] text-xs font-mono-tech uppercase tracking-wider text-slate-400 hover:text-rose-400 cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 sm:p-10 max-w-6xl w-full mx-auto">
        {activeTab === 'new' ? (
          /* SCREEN 1: ADD PRODUCT FORM */
          <div className="space-y-8">
            <div>
              <div className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[#E11D48] mb-2">
                PUBLISH TO COMMANDO LINEUP
              </div>
              <h1 className="font-syne text-3xl sm:text-4xl font-bold">Add New Product</h1>
              <p className="text-sm text-slate-400 mt-1">
                Published products immediately appear in the Commando Networks Product Lineup on
                the user website.
              </p>
            </div>

            <form
              onSubmit={handlePublish}
              className="bg-[#0b152a] border border-white/10 rounded-[12px] p-6 sm:p-8 space-y-6"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block font-mono-tech text-[11px] uppercase tracking-wider text-slate-400 mb-2">
                    Category *
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as ProductCategory)}
                    className="w-full px-4 py-3 rounded-[12px] bg-[#060d1a] border border-white/12 text-sm text-white focus:outline-none focus:border-[#E11D48]"
                  >
                    {PRODUCT_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-mono-tech text-[11px] uppercase tracking-wider text-slate-400 mb-2">
                    Product Name *
                  </label>
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Commando C3500-24X Managed Switch"
                    className="w-full px-4 py-3 rounded-[12px] bg-[#060d1a] border border-white/12 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-[#E11D48]"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="font-mono-tech text-[11px] uppercase tracking-wider text-slate-400">
                    Description *
                  </label>
                  <span className="font-mono-tech text-[11px] text-slate-500">
                    {description.length} / {MAX_DESC}
                  </span>
                </div>
                <textarea
                  required
                  rows={4}
                  maxLength={MAX_DESC}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Enter key technical capabilities, port density, throughput, and deployment use cases..."
                  className="w-full px-4 py-3 rounded-[12px] bg-[#060d1a] border border-white/12 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-[#E11D48] resize-none"
                />
              </div>

              {/* Drag-and-Drop Image Import */}
              <div>
                <label className="block font-mono-tech text-[11px] uppercase tracking-wider text-slate-400 mb-2">
                  Product Image Import (PNG / JPEG / WebP • Max 5MB) *
                </label>

                <div
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault()
                    const file = e.dataTransfer.files?.[0]
                    if (file) validateAndReadImage(file, setImageData)
                  }}
                  onClick={() => fileInputRef.current?.click()}
                  className="border-2 border-dashed border-white/15 hover:border-[#E11D48] rounded-[12px] p-6 text-center cursor-pointer transition-colors bg-[#060d1a]/60"
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0]
                      if (file) validateAndReadImage(file, setImageData)
                    }}
                  />

                  {imageData ? (
                    <div className="space-y-3">
                      <img
                        src={imageData}
                        alt="Preview"
                        className="max-h-56 mx-auto rounded-[12px] object-contain"
                      />
                      <div className="font-mono-tech text-[11px] text-emerald-400">
                        Image ready • Click or drop to replace
                      </div>
                    </div>
                  ) : (
                    <div className="py-6 space-y-2">
                      <ImagePlus className="w-8 h-8 text-[#E11D48] mx-auto" />
                      <div className="text-sm text-slate-200 font-medium">
                        Drag &amp; drop product image here, or click to browse
                      </div>
                      <div className="font-mono-tech text-[11px] text-slate-500">
                        PNG, JPG, WebP up to 5MB
                      </div>
                    </div>
                  )}
                </div>

                {imageError && <div className="text-xs text-rose-400 mt-2">{imageError}</div>}
              </div>

              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={resetForm}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-[12px] bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-xs font-mono-tech uppercase tracking-wider text-slate-300 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-crimson inline-flex items-center gap-2 px-6 py-3 rounded-[12px] text-xs font-mono-tech uppercase tracking-wider cursor-pointer disabled:opacity-60"
                >
                  <Plus className="w-4 h-4" />
                  <span>{submitting ? 'Publishing...' : 'Publish Product'}</span>
                </button>
              </div>
            </form>
          </div>
        ) : (
          /* SCREEN 2: MANAGE PUBLISHED PRODUCTS */
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <div className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[#E11D48] mb-2">
                  LIVE CATALOG
                </div>
                <h1 className="font-syne text-3xl sm:text-4xl font-bold">
                  Manage Published Products
                </h1>
              </div>

              <button
                onClick={() => setActiveTab('new')}
                className="btn-crimson inline-flex items-center gap-2 px-5 py-2.5 rounded-[12px] text-xs font-mono-tech uppercase tracking-wider cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Add Product</span>
              </button>
            </div>

            {/* Search + Category Filters */}
            <div className="flex flex-col md:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by product name or description..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-[12px] bg-[#0b152a] border border-white/12 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#E11D48]"
                />
              </div>

              <div className="flex flex-wrap gap-2">
                {(['All', ...PRODUCT_CATEGORIES] as const).map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setFilterCat(cat)}
                    className={`px-3.5 py-2 rounded-[12px] font-mono-tech text-[11px] uppercase tracking-wider border cursor-pointer transition-all ${
                      filterCat === cat
                        ? 'bg-[#E11D48] text-white border-[#E11D48]'
                        : 'bg-[#0b152a] text-slate-400 border-white/10 hover:text-white'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {apiError && (
              <div className="p-4 rounded-[12px] bg-rose-500/10 border border-rose-500/30 text-sm text-rose-300">
                {apiError}
              </div>
            )}

            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {[1, 2, 3].map((n) => (
                  <div
                    key={n}
                    className="h-72 rounded-[12px] bg-[#0b152a] border border-white/10 animate-pulse"
                  />
                ))}
              </div>
            ) : filteredProducts.length === 0 ? (
              <div className="bg-[#0b152a] border border-white/10 rounded-[12px] p-12 text-center space-y-4">
                <Package className="w-10 h-10 text-slate-600 mx-auto" />
                <div className="font-syne text-xl font-bold">No Published Products Yet</div>
                <p className="text-sm text-slate-400 max-w-md mx-auto">
                  Publish your first hardware product in Switches, Wireless, Routers, Gateways, or
                  Accessories and it will appear live on the user website.
                </p>
                <button
                  onClick={() => setActiveTab('new')}
                  className="btn-crimson inline-flex items-center gap-2 px-5 py-2.5 rounded-[12px] text-xs font-mono-tech uppercase tracking-wider cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add First Product</span>
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredProducts.map((prod) => (
                  <div
                    key={prod.id}
                    className="bg-[#0b152a] border border-white/10 rounded-[12px] overflow-hidden flex flex-col justify-between"
                  >
                    <div>
                      <div className="aspect-[16/10] bg-[#060d1a] overflow-hidden">
                        <img
                          src={resolveImg(prod.imageUrl)}
                          alt={prod.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-5 space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono-tech text-[10px] px-2.5 py-0.5 rounded-[12px] bg-[#E11D48]/15 text-[#E11D48] uppercase tracking-wider">
                            {prod.category}
                          </span>
                          <span className="font-mono-tech text-[10px] text-slate-500">
                            {new Date(prod.updatedAt).toLocaleDateString()}
                          </span>
                        </div>
                        <h3 className="font-syne text-lg font-bold text-white">{prod.name}</h3>
                        <p className="text-xs text-slate-400 line-clamp-3 leading-relaxed">
                          {prod.description}
                        </p>
                      </div>
                    </div>

                    <div className="px-5 py-3.5 border-t border-white/10 flex items-center justify-end gap-2">
                      <button
                        onClick={() => openEdit(prod)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[12px] bg-white/[0.06] hover:bg-white/[0.12] text-xs text-slate-200 cursor-pointer"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                        <span>Edit</span>
                      </button>
                      <button
                        onClick={() => setDeleting(prod)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[12px] bg-rose-500/15 hover:bg-rose-500/30 text-xs text-rose-300 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Delete</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </main>

      {/* EDIT SLIDE-OVER DRAWER */}
      {editing && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="absolute inset-0 bg-black/75 backdrop-blur-sm" onClick={() => setEditing(null)} />
          <form
            onSubmit={handleSaveEdit}
            className="relative z-10 w-full max-w-lg bg-[#0b152a] border-l border-white/10 h-full overflow-y-auto p-6 sm:p-8 flex flex-col justify-between"
          >
            <div className="space-y-5">
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <span className="font-mono-tech text-xs uppercase tracking-widest text-[#E11D48]">
                  EDIT PRODUCT
                </span>
                <button
                  type="button"
                  onClick={() => setEditing(null)}
                  className="p-1.5 rounded-[12px] hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div>
                <label className="block font-mono-tech text-[11px] uppercase tracking-wider text-slate-400 mb-1.5">
                  Category
                </label>
                <select
                  value={editCategory}
                  onChange={(e) => setEditCategory(e.target.value as ProductCategory)}
                  className="w-full px-4 py-3 rounded-[12px] bg-[#060d1a] border border-white/12 text-sm text-white"
                >
                  {PRODUCT_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-mono-tech text-[11px] uppercase tracking-wider text-slate-400 mb-1.5">
                  Product Name
                </label>
                <input
                  required
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="w-full px-4 py-3 rounded-[12px] bg-[#060d1a] border border-white/12 text-sm text-white"
                />
              </div>

              <div>
                <label className="block font-mono-tech text-[11px] uppercase tracking-wider text-slate-400 mb-1.5">
                  Description ({editDesc.length}/{MAX_DESC})
                </label>
                <textarea
                  required
                  rows={4}
                  maxLength={MAX_DESC}
                  value={editDesc}
                  onChange={(e) => setEditDesc(e.target.value)}
                  className="w-full px-4 py-3 rounded-[12px] bg-[#060d1a] border border-white/12 text-sm text-white resize-none"
                />
              </div>

              <div>
                <label className="block font-mono-tech text-[11px] uppercase tracking-wider text-slate-400 mb-1.5">
                  Product Image (Optional Replacement)
                </label>
                <img
                  src={editImageData || resolveImg(editing.imageUrl)}
                  alt={editName}
                  className="w-full h-44 object-cover rounded-[12px] border border-white/10 mb-2.5"
                />
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={(e) => {
                    const file = e.target.files?.[0]
                    if (file) validateAndReadImage(file, setEditImageData)
                  }}
                  className="text-xs text-slate-400"
                />
              </div>
            </div>

            <div className="pt-6 border-t border-white/10 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="px-4 py-2.5 rounded-[12px] bg-white/[0.06] text-xs font-mono-tech uppercase cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={savingEdit}
                className="btn-crimson px-5 py-2.5 rounded-[12px] text-xs font-mono-tech uppercase cursor-pointer"
              >
                {savingEdit ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* DELETE CONFIRMATION MODAL */}
      {deleting && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/75 backdrop-blur-sm" onClick={() => setDeleting(null)} />
          <div className="relative z-10 w-full max-w-md bg-[#0b152a] border border-white/15 rounded-[12px] p-6 space-y-4 shadow-2xl">
            <h3 className="font-syne text-xl font-bold text-white">Delete Product?</h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              Permanently delete <strong className="text-white">{deleting.name}</strong> from{' '}
              <span className="text-[#E11D48]">{deleting.category}</span>? This will immediately
              remove it from the live user website.
            </p>
            <div className="flex items-center justify-end gap-2.5 pt-2">
              <button
                onClick={() => setDeleting(null)}
                className="px-4 py-2 rounded-[12px] bg-white/[0.06] text-xs font-mono-tech uppercase cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmDelete}
                className="btn-crimson px-4 py-2 rounded-[12px] text-xs font-mono-tech uppercase cursor-pointer"
              >
                Confirm Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TOAST NOTIFICATION */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 bg-[#0b152a] border border-white/15 rounded-[12px] px-4 py-3.5 shadow-2xl flex items-center gap-3 max-w-md">
          <CheckCircle2
            className={`w-5 h-5 shrink-0 ${toast.type === 'success' ? 'text-emerald-400' : 'text-rose-400'}`}
          />
          <span className="text-xs sm:text-sm text-white">{toast.message}</span>
          {toast.actionLabel && toast.onAction && (
            <button
              onClick={toast.onAction}
              className="font-mono-tech text-[11px] uppercase text-[#E11D48] hover:underline shrink-0 cursor-pointer"
            >
              {toast.actionLabel}
            </button>
          )}
        </div>
      )}
    </div>
  )
}
