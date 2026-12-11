import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { productService } from '../services/productService.js'
import { categories } from '../data/products.js'
import { formatShortPrice } from '../utils/format.js'

export default function CreateListing() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({
    title: '',
    description: '',
    price: '',
    condition: 'Good',
    image: '',
    categoryId: '',
  })
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  function validateForm() {
    const next = {}
    if (!form.title.trim()) next.title = 'Please enter a title.'
    if (!form.description.trim()) next.description = 'Please enter a description.'
    if (!form.price) next.price = 'Please enter a price.'
    else if (isNaN(Number(form.price)) || Number(form.price) < 0) next.price = 'Price must be a valid number.'
    if (!form.categoryId) next.categoryId = 'Please select a category.'
    return next
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = validateForm()
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    setIsSubmitting(true)
    try {
      await productService.createProduct({
        title: form.title,
        description: form.description,
        price: Number(form.price),
        condition: form.condition,
        image: form.image || '',
        categoryId: form.categoryId,
      })
      navigate('/my-listings')
    } catch (error) {
      setErrors({ submit: error.response?.data?.message || 'Failed to create listing.' })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 mb-8">
          <span className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700 ring-1 ring-brand-200">
            List an item
          </span>
        </div>

        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 mb-2">
          Create a new listing
        </h1>
        <p className="text-sm text-slate-500 mb-8">
          Share your used study gear with students on your campus.
        </p>

        {errors.submit && (
          <div className="mb-6 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800">
            {errors.submit}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6" noValidate>
          <div>
            <label htmlFor="title" className="block text-sm font-semibold text-slate-700">
              Title
            </label>
            <input
              id="title"
              type="text"
              value={form.title}
              onChange={(event) => setForm({ ...form, title: event.target.value })}
              placeholder="e.g. Calculus textbook, 8th edition"
              className={`mt-2 w-full rounded-xl border px-4 py-3 text-sm text-slate-800 outline-none transition-colors duration-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-100 ${errors.title ? 'border-rose-500 focus:ring-rose-500' : 'border-slate-300 bg-white'}`}
            />
            {errors.title && <p className="mt-1.5 text-xs font-medium text-rose-600">{errors.title}</p>}
          </div>

          <div>
            <label htmlFor="description" className="block text-sm font-semibold text-slate-700">
              Description
            </label>
            <textarea
              id="description"
              rows="4"
              value={form.description}
              onChange={(event) => setForm({ ...form, description: event.target.value })}
              placeholder="Describe the condition, edition, and any details a buyer should know..."
              className={`mt-2 w-full rounded-xl border px-4 py-3 text-sm text-slate-800 outline-none transition-colors duration-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-100 ${errors.description ? 'border-rose-500 focus:ring-rose-500' : 'border-slate-300 bg-white'}`}
            />
            {errors.description && <p className="mt-1.5 text-xs font-medium text-rose-600">{errors.description}</p>}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="price" className="block text-sm font-semibold text-slate-700">
                Price (BDT)
              </label>
              <div className="relative">
                <span className="absolute left-3 top-9 text-slate-400">৳</span>
                <input
                  id="price"
                  type="number"
                  value={form.price}
                  onChange={(event) => setForm({ ...form, price: event.target.value })}
                  placeholder="0"
                  className="mt-2 w-full rounded-xl border pl-10 pr-4 py-3 text-sm text-slate-800 outline-none transition-colors duration-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
                />
              </div>
              {errors.price && <p className="mt-1.5 text-xs font-medium text-rose-600">{errors.price}</p>}
            </div>

            <div>
              <label htmlFor="condition" className="block text-sm font-semibold text-slate-700">
                Condition
              </label>
              <select
                id="condition"
                value={form.condition}
                onChange={(event) => setForm({ ...form, condition: event.target.value })}
                className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition-colors duration-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
              >
                <option value="Like New">Like New</option>
                <option value="Good">Good</option>
                <option value="Fair">Fair</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="categoryId" className="block text-sm font-semibold text-slate-700">
              Category
            </label>
            <select
              id="categoryId"
              value={form.categoryId}
              onChange={(event) => setForm({ ...form, categoryId: event.target.value })}
              className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition-colors duration-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
            >
              <option value="">Select a category</option>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
            {errors.categoryId && <p className="mt-1.5 text-xs font-medium text-rose-600">{errors.categoryId}</p>}
          </div>

          <div>
            <label htmlFor="image" className="block text-sm font-semibold text-slate-700">
              Image URL (optional)
            </label>
            <input
              id="image"
              type="url"
              value={form.image}
              onChange={(event) => setForm({ ...form, image: event.target.value })}
              placeholder="https://example.com/image.jpg"
              className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition-colors duration-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-xl bg-brand-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand-600/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-700 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {isSubmitting ? 'Creating listing...' : 'Publish listing'}
          </button>
        </form>
      </div>
    </section>
  )
}
