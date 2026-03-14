import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { products } from '../data/products'

const allCategories = ['All', ...new Set(products.map((p) => p.category))]

export default function Shop() {
  const { addItem } = useCart()
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedVariants, setSelectedVariants] = useState<Record<string, { size: string; color: string }>>({})

  const filtered = useMemo(
    () =>
      selectedCategory === 'All'
        ? products
        : products.filter((product) => product.category === selectedCategory),
    [selectedCategory],
  )

  const handleVariantChange = (productId: string, type: 'size' | 'color', value: string) => {
    setSelectedVariants(prev => ({
      ...prev,
      [productId]: {
        ...prev[productId],
        [type]: value,
      },
    }))
  }

  const getSelectedVariant = (productId: string) => {
    const selected = selectedVariants[productId]
    if (!selected) {
      // Default to first variant
      const product = products.find(p => p.id === productId)
      return product?.variants[0] || { size: '', color: '' }
    }
    return selected
  }

  const handleAddToCart = (productId: string) => {
    const product = products.find(p => p.id === productId)
    if (!product) return

    const selectedVariant = getSelectedVariant(productId)
    const variant = product.variants.find(v => v.size === selectedVariant.size && v.color === selectedVariant.color)
    if (variant) {
      addItem(product, variant)
    }
  }

  return (
    <section className="shop">
      <div className="container">
        <header className="shop-header">
          <h1>Shop Tanora</h1>
          <p>
            Browse a selection of campus-ready pieces. Tap any item to see details.
          </p>
          <div className="category-tabs" role="tablist">
            {allCategories.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={selectedCategory === category}
                className={
                  selectedCategory === category ? 'tab active' : 'tab'
                }
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </header>

        <div className="product-grid">
          {filtered.map((product) => {
            const selectedVariant = getSelectedVariant(product.id)
            const availableSizes = [...new Set(product.variants.map(v => v.size))]
            const availableColors = [...new Set(product.variants.map(v => v.color))]

            return (
              <article key={product.id} className="product-card">
                <div className="product-thumb" aria-hidden="true">
                  <img src={product.images[0]} alt={product.name} />
                </div>
                <div className="product-info">
                  <h3>{product.name}</h3>
                  <p>{product.description}</p>
                  
                  <div className="variant-selectors">
                    <div className="variant-group">
                      <label>Size</label>
                      <select
                        value={selectedVariant.size}
                        onChange={(e) => handleVariantChange(product.id, 'size', e.target.value)}
                      >
                        {availableSizes.map(size => (
                          <option key={size} value={size}>{size}</option>
                        ))}
                      </select>
                    </div>
                    
                    <div className="variant-group">
                      <label>Color</label>
                      <select
                        value={selectedVariant.color}
                        onChange={(e) => handleVariantChange(product.id, 'color', e.target.value)}
                      >
                        {availableColors.map(color => (
                          <option key={color} value={color}>{color}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="product-meta">
                    <span className="price">{product.price}</span>
                    <div className="product-actions">
                      <Link className="secondary-button" to={`/shop/${product.id}`}>
                        View
                      </Link>
                      <button
                        className="primary-button"
                        type="button"
                        onClick={() => handleAddToCart(product.id)}
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
