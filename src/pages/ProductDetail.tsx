import { Link, useParams } from 'react-router-dom'
import { useState } from 'react'
import { useCart } from '../context/CartContext'
import { products } from '../data/products'
import type { ProductVariant } from '../data/products'

export default function ProductDetail() {
  const { addItem } = useCart()
  const { productId } = useParams<{ productId: string }>()
  const product = products.find((item) => item.id === productId)

  if (!product) {
    return (
      <section className="shop">
        <div className="container">
          <h1>Product not found</h1>
          <p>The item you’re looking for wasn’t found. Try browsing our collection.</p>
          <Link className="primary-button" to="/shop">
            Back to Shop
          </Link>
        </div>
      </section>
    )
  }

  const [variant, setVariant] = useState<ProductVariant>(product.variants[0])
  const [currentImage, setCurrentImage] = useState(0)

  return (
    <section className="shop">
      <div className="container">
        <header className="shop-header">
          <h1>{product.name}</h1>
          <p>{product.description}</p>
        </header>

        <div className="product-detail">
          <div className="product-detail-thumb" aria-hidden="true">
            <img src={product.images[currentImage]} alt={product.name} />
            {product.images.length > 1 && (
              <div className="image-carousel">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    type="button"
                    className={`carousel-thumb ${index === currentImage ? 'active' : ''}`}
                    onClick={() => setCurrentImage(index)}
                  >
                    <img src={image} alt={`${product.name} ${index + 1}`} />
                  </button>
                ))}
              </div>
            )}
          </div>
          <div className="product-detail-info">
            <div className="price">{product.price}</div>
            <p>
              A curated campus essential—that fits seamlessly into class days,
              study nights, and weekend hangs.
            </p>
            <div className="product-actions">
              <div className="variant-select">
                <label>
                  Size & Color
                  <select
                    value={`${variant.size}/${variant.color}`}
                    onChange={(event) => {
                      const [size, color] = event.target.value.split('/')
                      const next = product.variants.find(
                        (v) => v.size === size && v.color === color,
                      )
                      if (next) setVariant(next)
                    }}
                  >
                    {product.variants.map((v) => (
                      <option key={`${v.size}-${v.color}`} value={`${v.size}/${v.color}`}>
                        {v.size} — {v.color}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
              <Link className="secondary-button" to="/shop">
                Back to Shop
              </Link>
              <button
                className="primary-button"
                type="button"
                onClick={() => addItem(product, variant)}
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
