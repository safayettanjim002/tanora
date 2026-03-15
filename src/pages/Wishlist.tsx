import { Link } from 'react-router-dom'
import { useWishlist } from '../context/WishlistContext'
import { useCart } from '../context/CartContext'
import { useToast } from '../context/ToastContext'

export default function Wishlist() {
  const { wishlist, removeFromWishlist } = useWishlist()
  const { addItem } = useCart()
  const { addToast } = useToast()

  const handleAddToCart = (product: any) => {
    // Convert wishlist product format to cart format
    const cartProduct = {
      id: product.id,
      name: product.name,
      price: `৳${product.price}`,
      description: product.description,
      category: product.category,
      images: [product.image_url],
      variants: [{ size: 'M', color: 'Default' }]
    }

    const variant = { size: 'M', color: 'Default' }
    addItem(cartProduct, variant)

    // Remove from wishlist after adding to cart
    removeFromWishlist(product.id)

    addToast(`${product.name} moved to cart!`, 'success')
  }

  const handleRemoveFromWishlist = (productId: string, productName: string) => {
    removeFromWishlist(productId)
    addToast(`${productName} removed from wishlist`, 'info')
  }

  if (wishlist.length === 0) {
    return (
      <section className="shop">
        <div className="container">
          <header className="shop-header">
            <h1>My Wishlist</h1>
            <p>Your favorite items are waiting for you.</p>
          </header>

          <div className="empty-wishlist">
            <div className="empty-state">
              <div className="empty-icon">💝</div>
              <h2>Your wishlist is empty</h2>
              <p>Start adding items you love to your wishlist!</p>
              <Link to="/shop" className="primary-button">
                Browse Products
              </Link>
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="shop">
      <div className="container">
        <header className="shop-header">
          <h1>My Wishlist</h1>
          <p>{wishlist.length} item{wishlist.length !== 1 ? 's' : ''} in your wishlist</p>
        </header>

        <div className="wishlist-grid">
          {wishlist.map((product) => (
            <article key={product.id} className="wishlist-card">
              <div className="wishlist-image">
                <img src={product.image_url} alt={product.name} />
                <button
                  className="remove-wishlist"
                  onClick={() => handleRemoveFromWishlist(product.id, product.name)}
                  aria-label={`Remove ${product.name} from wishlist`}
                >
                  ×
                </button>
              </div>

              <div className="wishlist-info">
                <h3>{product.name}</h3>
                <p className="wishlist-category">{product.category}</p>
                <p className="wishlist-description">{product.description}</p>
                <div className="wishlist-price">৳{product.price}</div>
              </div>

              <div className="wishlist-actions">
                <Link
                  to={`/shop/${product.id}`}
                  className="secondary-button"
                >
                  View Details
                </Link>
                <button
                  className="primary-button"
                  onClick={() => handleAddToCart(product)}
                >
                  Add to Cart
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}