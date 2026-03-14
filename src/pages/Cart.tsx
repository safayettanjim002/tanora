import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function Cart() {
  const { items, totalItems, removeItem, updateQuantity, clear } = useCart()

  return (
    <section className="shop">
      <div className="container">
        <header className="shop-header">
          <h1>Your Cart</h1>
          <p>You have {totalItems} item{totalItems === 1 ? '' : 's'} in your cart.</p>
        </header>

        {!items.length ? (
          <div className="cart-empty">
            <p>Your cart is currently empty.</p>
            <Link className="primary-button" to="/shop">
              Browse Shop
            </Link>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {items.map((item) => (
                <div
                  key={`${item.product.id}-${item.variant.size}-${item.variant.color}`}
                  className="cart-item"
                >
                  <div className="cart-item-info">
                    <h3>{item.product.name}</h3>
                    <p>{item.product.description}</p>
                    <div className="cart-item-meta">
                      <span className="price">{item.product.price}</span>
                      <span className="quantity">Qty: {item.quantity}</span>
                    </div>
                    <div className="cart-item-variant">
                      <span>{item.variant.size}</span> · <span>{item.variant.color}</span>
                    </div>
                    <div className="quantity-controls">
                      <button
                        type="button"
                        className="secondary-button"
                        onClick={() =>
                          updateQuantity(
                            item.product.id,
                            item.variant,
                            Math.max(1, item.quantity - 1),
                          )
                        }
                      >
                        -
                      </button>
                      <span className="quantity">{item.quantity}</span>
                      <button
                        type="button"
                        className="secondary-button"
                        onClick={() =>
                          updateQuantity(item.product.id, item.variant, item.quantity + 1)
                        }
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <button
                    className="secondary-button"
                    type="button"
                    onClick={() => removeItem(item.product.id, item.variant)}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>

            <div className="cart-actions">
              <button className="primary-button" type="button" onClick={clear}>
                Clear Cart
              </button>
              <Link className="secondary-button" to="/checkout">
                Continue to Checkout
              </Link>
            </div>
          </>
        )}
      </div>
    </section>
  )
}
