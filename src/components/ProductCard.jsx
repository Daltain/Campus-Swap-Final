import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { formatShortPrice } from '../utils/format.js'
import { conditionStyles } from '../data/products.js'
import { HeartIcon, MapPinIcon, MessageIcon } from './Icons'
import { favoritesService } from '../services/favoritesService.js'
import { useAuth } from '../context/AuthContext.jsx'

export default function ProductCard({ product }) {
  const { user, isAuthenticated } = useAuth()
  const [isSaved, setIsSaved] = useState(false)
  const [imageSrc, setImageSrc] = useState(product.image)
  const [isChecking, setIsChecking] = useState(true)

  useEffect(() => {
    if (isAuthenticated && user) {
      favoritesService
        .isFavorited(user.id, product.id)
        .then((favorited) => {
          setIsSaved(favorited)
          setIsChecking(false)
        })
        .catch(() => setIsChecking(false))
    } else {
      setIsChecking(false)
    }
  }, [isAuthenticated, user, product.id])

  function handleImageError() {
    setImageSrc('/images/placeholder.svg')
  }

  async function toggleFavorite() {
    if (!isAuthenticated || !user) return
    try {
      if (isSaved) {
        await favoritesService.removeFavorite(user.id, product.id)
      } else {
        await favoritesService.addFavorite(user.id, product.id)
      }
      setIsSaved((saved) => !saved)
    } catch (err) {
      console.error('Failed to toggle favorite:', err)
    }
  }

  const savings = product.originalPrice - product.price

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-xl hover:shadow-slate-200/70">
      <div className="relative h-48 w-full overflow-hidden bg-slate-100">
        <img
          src={imageSrc}
          alt={product.name}
          loading="lazy"
          onError={handleImageError}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-slate-900/85 px-3 py-1 text-xs font-semibold capitalize text-white">
          {product.category}
        </span>
        <span
          className={[
            'absolute right-3 top-3 rounded-full px-3 py-1 text-xs font-semibold ring-1',
            conditionStyles[product.condition],
          ].join(' ')}
        >
          {product.condition}
        </span>
        <button
          type="button"
          onClick={toggleFavorite}
          aria-label={isSaved ? 'Remove from saved items' : 'Save item'}
          aria-pressed={isSaved}
          disabled={isChecking}
          className={[
            'absolute bottom-3 right-3 grid h-9 w-9 place-items-center rounded-full backdrop-blur transition-colors duration-200',
            isSaved
              ? 'bg-rose-500 text-white'
              : 'bg-white/90 text-slate-600 hover:bg-white hover:text-rose-500',
          ].join(' ')}
        >
          <HeartIcon filled={isSaved} className="h-4.5 w-4.5" />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <Link to={`/products/${product.id}`}>
          <h3 className="text-base font-bold leading-snug text-slate-900 transition-colors duration-200 group-hover:text-brand-700">
            {product.name}
          </h3>
        </Link>
        <p className="mt-1 text-xs font-medium text-slate-500">{product.subtitle || product.category}</p>

        <div className="mt-4 flex flex-wrap items-baseline gap-2">
          <span className="text-2xl font-extrabold text-brand-700">
            {formatShortPrice(product.price)}
          </span>
          <span className="text-sm text-slate-400 line-through">
            {formatShortPrice(product.originalPrice || product.price)}
          </span>
          {savings > 0 && (
            <span className="text-xs font-semibold text-emerald-600">
              Save {formatShortPrice(savings)}
            </span>
          )}
        </div>

        <p className="mt-3 text-xs leading-relaxed text-slate-500">
          {product.description}
        </p>

        <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-100 pt-4 text-xs text-slate-500">
          <span className="flex items-center gap-1.5">
            <MapPinIcon className="h-4 w-4 text-slate-400" />
            {product.campus}
          </span>
          <span>{product.posted}</span>
        </div>

        <div className="mt-4 flex items-center justify-between gap-3">
          <span className="text-xs font-semibold text-slate-600">Seller: {product.seller}</span>
          <Link
            to={`/contact?item=${encodeURIComponent(product.name)}`}
            className="inline-flex items-center gap-1.5 rounded-lg bg-brand-50 px-3 py-2 text-xs font-semibold text-brand-700 transition-colors duration-200 hover:bg-brand-600 hover:text-white"
          >
            <MessageIcon className="h-4 w-4" />
            Message seller
          </Link>
        </div>
      </div>
    </article>
  )
}
