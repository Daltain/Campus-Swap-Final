import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import CategoryCard from '../components/CategoryCard'
import CtaBand from '../components/CtaBand'
import Features from '../components/Features'
import FeaturedProducts from '../components/FeaturedProducts'
import Hero from '../components/Hero'
import HowItWorks from '../components/HowItWorks'
import SectionHeading from '../components/SectionHeading'
import { categoryService } from '../services/categoryService.js'
import { productService } from '../services/productService.js'
import { scrollToSection } from '../utils/scroll'

export default function Home() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [searchQuery, setSearchQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('all')
  const [categories, setCategories] = useState([])
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  const categoryFromUrl = searchParams.get('category') || 'all'

  useEffect(() => {
    if (categoryFromUrl !== activeCategory) {
      setActiveCategory(categoryFromUrl)
    }
  }, [categoryFromUrl, activeCategory])

  useEffect(() => {
    async function loadData() {
      try {
        const [catResult, prodResult] = await Promise.all([
          categoryService.getCategories(),
          productService.getProducts(),
        ])
        setCategories(catResult.categories || catResult || [])
        setProducts((prodResult.products || []).map((p) => p))
      } catch (err) {
        console.error('Failed to load home data:', err)
      } finally {
        setLoading(false)
      }
    }
    loadData()
  }, [])

  function handleCategoryChange(category) {
    setActiveCategory(category)
    setSearchParams(category === 'all' ? {} : { category })
  }

  function handleCategoryBrowse(category) {
    handleCategoryChange(category)
    scrollToSection('featured')
  }

  function handleSearchSubmit(event) {
    event.preventDefault()
    scrollToSection('featured')
  }

  function handleClearFilters() {
    setSearchQuery('')
    handleCategoryChange('all')
  }

  if (loading) {
    return (
      <>
        <Hero
          searchQuery=""
          onSearchChange={() => {}}
          onSearchSubmit={() => {}}
          activeCategory="all"
          onCategoryChange={() => {}}
          categories={[]}
        />
        <section id="categories" className="scroll-mt-24 bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading eyebrow="Browse by category" title="Everything a semester needs" />
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="animate-pulse rounded-2xl border border-slate-200 bg-white p-5" />
              ))}
            </div>
          </div>
        </section>
        <FeaturedProducts
          products={[]}
          categories={[]}
          searchQuery=""
          activeCategory="all"
          onCategoryChange={() => {}}
          onClearFilters={() => {}}
        />
        <HowItWorks />
        <Features />
        <CtaBand />
      </>
    )
  }

  return (
    <>
      <Hero
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSearchSubmit={handleSearchSubmit}
        activeCategory={activeCategory}
        onCategoryChange={handleCategoryBrowse}
        categories={categories}
      />

      <section id="categories" className="scroll-mt-24 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Browse by category"
            title="Everything a semester needs"
            description="Pick a category to see the matching listings straight away."
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category) => (
              <CategoryCard
                key={category.id}
                category={{ ...category, image: category.image || '/images/placeholder.svg', icon: category.slug }}
                productCount={products.filter((product) => product.category === category.id).length}
                isActive={activeCategory === category.id}
                onSelect={handleCategoryBrowse}
              />
            ))}
          </div>
        </div>
      </section>

      <FeaturedProducts
        products={products}
        categories={categories}
        searchQuery={searchQuery}
        activeCategory={activeCategory}
        onCategoryChange={handleCategoryChange}
        onClearFilters={handleClearFilters}
      />

      <HowItWorks />
      <Features />
      <CtaBand />
    </>
  )
}
