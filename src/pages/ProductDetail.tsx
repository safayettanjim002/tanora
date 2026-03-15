import { Link, useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { useCart } from '../context/CartContext'
import { apiService } from '../services/api'

interface Product {
  id: string
  name: string
  price: number
  description: string
  category: string
  image_url: string
  stock_quantity: number
}

export default function ProductDetail() {
  const { addItem } = useCart()
  const { productId } = useParams<{ productId: string }>()
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchProduct = async () => {
      if (!productId) return

      try {
        setLoading(true)
        const response = await apiService.getProduct(productId)
        setProduct(response.product)
      } catch (err) {
        setError('Failed to load product')
        console.error('Error fetching product:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchProduct()
  }, [productId])

  const handleAddToCart = () => {
    if (!product) return

    // Convert API product format to cart format
    const cartProduct = {
      id: product.id,
      name: product.name,
      price: `৳${product.price}`,
      description: product.description,
      category: product.category,
      images: [product.image_url],
      variants: [{ size: 'M', color: 'Default' }] // Simplified for now
    }

    const variant = { size: 'M', color: 'Default' }
    addItem(cartProduct, variant)
  }

  if (loading) {
    return (
      <section className="shop">
        <div className="container">
          <div className="loading">Loading product...</div>
        </div>
      </section>
    )
  }

  if (error || !product) {
    return (
      <section className="shop">
        <div className="container">
          <h1>Product not found</h1>
          <p>The item you're looking for wasn't found. Try browsing our collection.</p>
          <Link className="primary-button" to="/shop">
            Back to Shop
          </Link>
        </div>
      </section>
    )
  }

  return (
    <section className="shop">
      <div className="container">
        <header className="shop-header">
          <h1>{product.name}</h1>
          <p>{product.description}</p>
        </header>

        <div className="product-detail">
          <div className="product-detail-thumb" aria-hidden="true">
            <img src={product.image_url} alt={product.name} />
          </div>
          <div className="product-detail-info">
            <div className="price">৳{product.price}</div>
            <p>
              A curated campus essential—that fits seamlessly into class days,
              study nights, and weekend hangs.
            </p>
            <div className="product-actions">
              <Link className="secondary-button" to="/shop">
                Back to Shop
              </Link>
              <button
                className="primary-button"
                type="button"
                onClick={handleAddToCart}
              >
                Add to cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
