import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { apiService } from '../services/api'

type CheckoutForm = {
  name: string
  email: string
  address: string
  city: string
  country: string
  payment: string
  cardNumber: string
  expiry: string
  cvv: string
}

export default function Checkout() {
  const { items, clear } = useCart()
  const [orderPlaced, setOrderPlaced] = useState(false)
  const [currentStep, setCurrentStep] = useState(1)
  const [form, setForm] = useState<CheckoutForm>({
    name: '',
    email: '',
    address: '',
    city: '',
    country: '',
    payment: 'Card',
    cardNumber: '',
    expiry: '',
    cvv: '',
  })
  const [error, setError] = useState<string | null>(null)

  const subtotal = items.reduce((sum, item) => {
    const value = parseFloat(item.product.price.replace(/[^0-9.]/g, ''))
    return sum + value * item.quantity
  }, 0)

  const getShippingCost = (country: string) => {
    const shippingRates: Record<string, number> = {
      'Bangladesh': 599,
      'India': 899,
      'Pakistan': 999,
      'Nepal': 1099,
      'Sri Lanka': 1199,
      'Bhutan': 1299,
      'Maldives': 1599,
    }
    return shippingRates[country] || 1599 // Default international rate
  }

  const shippingCost = getShippingCost(form.country)
  const total = subtotal + shippingCost

  const handleNext = () => {
    setError(null)

    if (currentStep === 1) {
      const missing = ['name', 'email', 'address', 'city', 'country'].find(
        (key) => !form[key as keyof CheckoutForm].trim(),
      )
      if (missing) {
        setError('Please fill in all shipping fields.')
        return
      }
    } else if (currentStep === 2) {
      if (form.payment === 'Card') {
        const missing = ['cardNumber', 'expiry', 'cvv'].find(
          (key) => !form[key as keyof CheckoutForm].trim(),
        )
        if (missing) {
          setError('Please fill in all payment fields.')
          return
        }
      }
    }

    setCurrentStep((prev) => prev + 1)
  }

  const handleBack = () => {
    setCurrentStep((prev) => prev - 1)
    setError(null)
  }

  const handlePlaceOrder = async () => {
    try {
      setError(null)

      // Prepare order data for API
      const orderData = {
        items: items.map(item => ({
          product_id: item.product.id,
          quantity: item.quantity,
          price: parseFloat(item.product.price.replace(/[^0-9.]/g, ''))
        })),
        total_amount: total,
        shipping_address: `${form.name}\n${form.address}\n${form.city}, ${form.country}\n${form.email}`
      }

      // Create order via API
      await apiService.createOrder(orderData)

      // Clear cart and show success
      clear()
      setOrderPlaced(true)
    } catch (err) {
      console.error('Error placing order:', err)
      setError('Failed to place order. Please try again.')
    }
  }

  if (!items.length && !orderPlaced) {
    return (
      <section className="shop">
        <div className="container">
          <h1>Checkout</h1>
          <p>Your cart is empty. Add some items before checking out.</p>
          <Link className="primary-button" to="/shop">
            Browse Shop
          </Link>
        </div>
      </section>
    )
  }

  if (orderPlaced) {
    return (
      <section className="shop">
        <div className="container">
          <h1>Order Confirmed</h1>
          <p>
            Thanks for exploring Tanora — your order has been placed (demo mode).
          </p>
          <Link className="primary-button" to="/shop">
            Continue Shopping
          </Link>
        </div>
      </section>
    )
  }

  return (
    <section className="shop">
      <div className="container">
        <header className="shop-header">
          <h1>Checkout</h1>
          <div className="checkout-steps">
            <div className={`step ${currentStep >= 1 ? 'active' : ''}`}>
              <span className="step-number">1</span>
              <span className="step-label">Shipping</span>
            </div>
            <div className={`step ${currentStep >= 2 ? 'active' : ''}`}>
              <span className="step-number">2</span>
              <span className="step-label">Payment</span>
            </div>
            <div className={`step ${currentStep >= 3 ? 'active' : ''}`}>
              <span className="step-number">3</span>
              <span className="step-label">Review</span>
            </div>
          </div>
        </header>

        <div className="checkout-grid">
          <div className="checkout-items">
            {items.map((item) => (
              <div key={`${item.product.id}-${item.variant.size}-${item.variant.color}`} className="checkout-item">
                <div>
                  <h3>{item.product.name}</h3>
                  <div className="checkout-meta">
                    <span className="quantity">Qty: {item.quantity}</span>
                    <span className="price">{item.product.price}</span>
                  </div>
                  <div className="checkout-variant">
                    {item.variant.size} · {item.variant.color}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <aside className="checkout-summary">
            {error && <div className="form-error">{error}</div>}

            {currentStep === 1 && (
              <div className="checkout-form">
                <h2>Shipping Information</h2>
                <label>
                  Full name
                  <input
                    value={form.name}
                    onChange={(event) =>
                      setForm((prev) => ({ ...prev, name: event.target.value }))
                    }
                    placeholder="Jane Doe"
                  />
                </label>

                <label>
                  Email address
                  <input
                    type="email"
                    value={form.email}
                    onChange={(event) =>
                      setForm((prev) => ({ ...prev, email: event.target.value }))
                    }
                    placeholder="jane@example.com"
                  />
                </label>

                <label>
                  Shipping address
                  <input
                    value={form.address}
                    onChange={(event) =>
                      setForm((prev) => ({ ...prev, address: event.target.value }))
                    }
                    placeholder="123 College Ave"
                  />
                </label>

                <label>
                  City
                  <input
                    value={form.city}
                    onChange={(event) =>
                      setForm((prev) => ({ ...prev, city: event.target.value }))
                    }
                    placeholder="City"
                  />
                </label>

                <label>
                  Country
                  <input
                    value={form.country}
                    onChange={(event) =>
                      setForm((prev) => ({ ...prev, country: event.target.value }))
                    }
                    placeholder="Country"
                  />
                </label>
              </div>
            )}

            {currentStep === 2 && (
              <div className="checkout-form">
                <h2>Payment Information</h2>
                <label>
                  Payment method
                  <select
                    value={form.payment}
                    onChange={(event) =>
                      setForm((prev) => ({ ...prev, payment: event.target.value }))
                    }
                  >
                    <option>Card</option>
                    <option>PayPal</option>
                    <option>Bank transfer</option>
                  </select>
                </label>

                {form.payment === 'Card' && (
                  <>
                    <label>
                      Card number
                      <input
                        value={form.cardNumber}
                        onChange={(event) =>
                          setForm((prev) => ({ ...prev, cardNumber: event.target.value }))
                        }
                        placeholder="1234 5678 9012 3456"
                      />
                    </label>

                    <div className="form-row">
                      <label>
                        Expiry date
                        <input
                          value={form.expiry}
                          onChange={(event) =>
                            setForm((prev) => ({ ...prev, expiry: event.target.value }))
                          }
                          placeholder="MM/YY"
                        />
                      </label>

                      <label>
                        CVV
                        <input
                          value={form.cvv}
                          onChange={(event) =>
                            setForm((prev) => ({ ...prev, cvv: event.target.value }))
                          }
                          placeholder="123"
                        />
                      </label>
                    </div>
                  </>
                )}
              </div>
            )}

            {currentStep === 3 && (
              <div className="checkout-review">
                <h2>Review Your Order</h2>
                <div className="review-section">
                  <h3>Shipping</h3>
                  <p>{form.name}</p>
                  <p>{form.address}, {form.city}, {form.country}</p>
                  <p>{form.email}</p>
                </div>
                <div className="review-section">
                  <h3>Payment</h3>
                  <p>{form.payment}</p>
                  {form.payment === 'Card' && (
                    <p>**** **** **** {form.cardNumber.slice(-4)}</p>
                  )}
                </div>
              </div>
            )}

            <div className="summary-row">
              <span>Items</span>
              <span>{items.length}</span>
            </div>
            <div className="summary-row">
              <span>Subtotal</span>
              <span>৳{subtotal.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              <span>৳{shippingCost.toFixed(2)}</span>
            </div>
            <div className="summary-row total-row">
              <span>Total</span>
              <span>৳{total.toFixed(2)}</span>
            </div>

            <div className="checkout-actions">
              {currentStep > 1 && (
                <button className="secondary-button" onClick={handleBack}>
                  Back
                </button>
              )}
              {currentStep < 3 ? (
                <button className="primary-button" onClick={handleNext}>
                  Next
                </button>
              ) : (
                <button className="primary-button" onClick={handlePlaceOrder}>
                  Place Order
                </button>
              )}
            </div>

            <Link className="secondary-button" to="/cart">
              Back to Cart
            </Link>
          </aside>
        </div>
      </div>
    </section>
  )
}
