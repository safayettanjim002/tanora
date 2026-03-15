import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useToast } from '../context/ToastContext'
import { useWishlist } from '../context/WishlistContext'
import { apiService } from '../services/api'
import { ProductSkeleton } from '../components/Skeletons'

interface Product {
  id: string
  name: string
  price: number
  description: string
  category: string
  image_url: string
  stock_quantity: number
}

const allCategories = ['All', 'Campus Essentials', 'Formal Wear for Men', 'Formal Wear for Women']

export default function Shop() {
  const { addItem } = useCart()
  const { addToast } = useToast()
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist()
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [searchTerm, setSearchTerm] = useState('')
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const handleAddToCart = (product: Product) => {
    const cartProduct = {
      id: product.id,
      name: product.name,
      price: product.price.toString(),
      description: product.description,
      category: product.category,
      images: [product.image_url],
      variants: [{ size: 'M', color: 'Default' }]
    }

    const variant = { size: 'M', color: 'Default' }
    addItem(cartProduct, variant)
    addToast('Product added to cart!', 'success')
  }

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true)
        const response = await apiService.getProducts()
        setProducts(response.products)
      } catch (err) {
        setError('Failed to load products')
        console.error('Error fetching products:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [])

  const filtered = useMemo(
    () => {
      let filteredProducts = products

      // Filter by category
      if (selectedCategory !== 'All') {
        filteredProducts = filteredProducts.filter((product) => product.category === selectedCategory)
      }

      // Filter by search term
      if (searchTerm.trim()) {
        const term = searchTerm.toLowerCase()
        filteredProducts = filteredProducts.filter((product) =>
          product.name.toLowerCase().includes(term) ||
          product.description.toLowerCase().includes(term) ||
          product.category.toLowerCase().includes(term)
        )
      }

      return filteredProducts
    },
    [selectedCategory, searchTerm, products],
  )

  const handleWishlistToggle = (product: Product) => {
    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id)
      addToast(`${product.name} removed from wishlist`, 'info')
    } else {
      addToWishlist(product)
      addToast(`${product.name} added to wishlist!`, 'success')
    }
  }

  if (loading) {
    return (
      <section className="shop">
        <div className="container">
          <header className="shop-header">
            <h1>Shop Tanora</h1>
            <p>
              Browse a selection of campus-ready pieces. Tap any item to see details.
            </p>
            <div className="search-container">
              <input
                type="text"
                placeholder="Search products..."
                className="search-input"
                disabled
              />
            </div>
            <div className="category-tabs" role="tablist">
              {allCategories.map((category) => (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  className="tab"
                  disabled
                >
                  {category}
                </button>
              ))}
            </div>
          </header>

          <div className="product-grid">
            {Array.from({ length: 8 }).map((_, index) => (
              <ProductSkeleton key={index} />
            ))}
          </div>
        </div>
      </section>
    )
  }

  if (error) {
    return (
      <section className="shop">
        <div className="container">
          <div className="error">{error}</div>
        </div>
      </section>
    )
  }

  return (
    <section className="shop">
      <div className="container">
        <header className="shop-header">
          <h1>Shop Tanora</h1>
          <p>
            Browse a selection of campus-ready pieces. Tap any item to see details.
          </p>

          <div className="search-container">
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>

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
          {filtered.map((product) => (
            <article key={product.id} className="product-card">
              <div className="product-thumb" aria-hidden="true">
                <img src={product.image_url} alt={product.name} />
                <button
                  className={`wishlist-btn ${isInWishlist(product.id) ? 'active' : ''}`}
                  onClick={() => handleWishlistToggle(product)}
                  aria-label={isInWishlist(product.id) ? 'Remove from wishlist' : 'Add to wishlist'}
                >
                  {isInWishlist(product.id) ? '❤️' : '🤍'}
                </button>
              </div>
              <div className="product-info">
                <h3>{product.name}</h3>
                <p>{product.description}</p>

                <div className="product-meta">
                  <span className="price">৳{product.price}</span>
                  <div className="product-actions">
                    <Link className="secondary-button" to={`/shop/${product.id}`}>
                      View
                    </Link>
                    <button
                      className="primary-button"
                      type="button"
                      onClick={() => handleAddToCart(product)}
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
