import { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { productService } from '../services/productService.js'
import { favoritesService } from '../services/favoritesService.js'
import { inquiriesService } from '../services/inquiriesService.js'
import { formatShortPrice } from '../utils/format.js'
import { conditionStyles } from '../data/products.js'
import { HeartIcon, MapPinIcon, MessageIcon, ShieldIcon } from '../components/Icons.jsx'

export default function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user, isAuthenticated } = useAuth()
  const [product, setProduct] = useState(null)
  const [isFavorited, setIsFavorited] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [message, setMessage] = useState('')

  useEffect(() => {
    loadProduct()
  }, [id])

  async function loadProduct() {
    setLoading(true)
    setError(null)
    try {
      const data = await productService.getProductById(id)
      setProduct(data)
      if (isAuthenticated && user) {
        const favorited = await favoritesService.isFavorited(user.id, data.id)
        setIsFavorited(favorited)
      }
    } catch (err) {
      setError('Unable to load this listing.')
    } finally {
      setLoading(false)
    }
  }

  async function toggleFavorite() {
    if (!isAuthenticated) {
      navigate('/login')
      return
    }
    if (!user || !product) return

    try {
      if (isFavorited) {
        await favoritesService.removeFavorite(user.id, product.id)
      } else {
        await favoritesService.addFavorite(user.id, product.id)
      }
      setIsFavorited(!isFavorited)
    } catch (err) {
      setError(err.message || 'Failed to update favorites.')
    }
  }

  async function sendInquiry() {
    if (!isAuthenticated) {
      navigate('/login')
      return
    }
    if (!user || !product || !message.trim()) return

    try {
      await inquiriesService.createInquiry({
        productId: product.id,
        buyerId: user.id,
        message: message.trim(),
      })
      setMessage('')
      setError('Message sent to the seller.')
      setTimeout(() => setError(null), 4000)
    } catch (err) {
      setError(err.message || 'Failed to send message.')
    }
  }

  if (loading) {
    return (
      <section className="bg-white py-24">
        <div className="mx-auto max-w-2xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-slate-500">Loading listing...</p>
        </div>
      </section>
    )
  }

  if (error || !product) {
    return (
      <section className="bg-white py-24">
        <div className="mx-auto max-w-2xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-rose-600">{error || 'Listing not found.'}</p>
          <Link to="/" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-700">
            Back to home
          </Link>
        </div>
      </section>
    )
  }

  return (
    <section className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          <div>
            <div className="relative h-64 rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
              <img
                src={product.image}
                alt={product.name}
                className="h-full w-full object-cover"
              />
              <span className={[
                'absolute right-3 top-3 rounded-full px-3 py-1 text-xs font-semibold ring-1',
                conditionStyles[product.condition],
              ].join(' ')}>
                {product.condition}
              </span>
            </div>
            <div className="mt-4 flex items-center gap-4 text-xs text-slate-500">
              <span className="flex items-center gap-1">
                <MapPinIcon className="h-3 w-3" />
                {product.campus}
              </span>
              <span>{product.sellerDetail?.name || product.seller}</span>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-extrabold text-brand-700">
                {formatShortPrice(product.price)}
              </span>
              <span className="text-sm text-slate-400 line-through">
                {formatShortPrice(product.originalPrice || product.price)}
              </span>
            </div>

            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
              {product.name}
            </h1>
            <p className="mt-2 text-sm font-semibold uppercase tracking-wide text-slate-500">
              {product.category}
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              {product.description}
            </p>

            <div className="mt-6 flex items-center gap-3">
              <button
                type="button"
                onClick={toggleFavorite}
                aria-pressed={isFavorited}
                className={[
                  'grid h-10 w-10 place-items-center rounded-full backdrop-blur transition-colors duration-200',
                  isFavorited ? 'bg-rose-500 text-white' : 'bg-white/90 text-slate-600 hover:bg-white hover:text-rose-500',
                ].join(' ')}
              >
                <HeartIcon filled={isFavorited} className="h-5 w-5" />
              </button>

              {isAuthenticated ? (
                <button
                  type="button"
                  onClick={() => navigate('/contact')}
                  className="flex-1 rounded-xl bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-600/25 hover:bg-brand-700 transition-colors"
                >
                  <MessageIcon className="h-4 w-4" /> Message seller
                </button>
              ) : (
                <Link
                  to="/login"
                  className="flex-1 rounded-xl bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-600/25 hover:bg-brand-700 transition-colors text-center"
                >
                  <MessageIcon className="h-4 w-4" /> Message seller
                </Link>
              )}
            </div>

            <div className="mt-6 rounded-xl border border-slate-200 bg-white p-4">
              <div className="flex items-center gap-2 text-sm font-medium text-brand-700">
                <ShieldIcon className="h-4 w-4" />
                Verified seller
              </div>
              <p className="mt-1 text-sm text-slate-500">
                {product.sellerDetail?.name || product.seller} · {product.sellerDetail?.department || product.campus}
              </p>
            </div>
          </div>
        </div>

        {error && (
          <div className="mt-6 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800">
            {error}
          </div>
        )}

        {!isAuthenticated && (
          <div className="mt-8 rounded-xl border border-brand-200 bg-brand-50 p-6 text-center">
            <p className="text-sm text-brand-700">
              Sign in to message the seller and save this listing to your favorites.
            </p>
          </div>
        )}

        {/* Inquiry form (for sellers/buyers) */}
        {isAuthenticated && user && product.sellerId !== user.id && (
          <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:p-8">
            <h2 className="text-lg font-bold text-slate-900">Ask the seller</h2>
            <p className="mt-2 text-sm text-slate-500">
              Have a question about this listing? Send a message to the seller.
            </p>
            <form
              onSubmit={(event) => {
                event.preventDefault()
                sendInquiry()
              }}
              className="mt-6 space-y-4"
              noValidate
            >
              <div>
                <label htmlFor="inquiry-message" className="block text-sm font-semibold text-slate-700">
                  Message
                </label>
                <textarea
                  id="inquiry-message"
                  rows="3"
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  placeholder="Is this still available?"
                  className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition-colors duration-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
                />
              </div>
              <button
                type="submit"
                className="rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand-600/25 transition-all duration-200 hover:bg-brand-700"
              >
                Send message
              </button>
            </form>
          </div>
        )}
      </div>
    </section>
  )
}
