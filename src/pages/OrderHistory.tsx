import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

type Order = {
  id: string
  date: string
  items: Array<{
    product: {
      id: string
      name: string
      price: string
      images: string[]
    }
    variant: {
      size: string
      color: string
    }
    quantity: number
  }>
  subtotal: number
  shippingCost: number
  total: number
  shipping: {
    name: string
    email: string
    address: string
    city: string
    country: string
  }
  payment: string
}

export default function OrderHistory() {
  const [orders, setOrders] = useState<Order[]>([])

  useEffect(() => {
    const savedOrders = JSON.parse(localStorage.getItem('orders') || '[]')
    setOrders(savedOrders.reverse()) // Most recent first
  }, [])

  if (!orders.length) {
    return (
      <section className="shop">
        <div className="container">
          <h1>Order History</h1>
          <p>You haven't placed any orders yet.</p>
          <Link className="primary-button" to="/shop">
            Start Shopping
          </Link>
        </div>
      </section>
    )
  }

  return (
    <section className="shop">
      <div className="container">
        <header className="shop-header">
          <h1>Order History</h1>
          <p>Track your past purchases and reorder favorites.</p>
        </header>

        <div className="orders-grid">
          {orders.map((order) => (
            <div key={order.id} className="order-card">
              <div className="order-header">
                <div>
                  <h3>Order #{order.id.slice(-6)}</h3>
                  <p className="order-date">
                    {new Date(order.date).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </p>
                </div>
                <div className="order-total">
                  <span className="total-label">Total</span>
                  <span className="total-amount">৳{order.total.toFixed(2)}</span>
                </div>
              </div>

              <div className="order-items">
                {order.items.map((item, index) => (
                  <div key={index} className="order-item">
                    <div className="order-item-image">
                      <img
                        src={item.product.images[0]}
                        alt={item.product.name}
                      />
                    </div>
                    <div className="order-item-details">
                      <h4>{item.product.name}</h4>
                      <div className="order-item-meta">
                        <span>Qty: {item.quantity}</span>
                        <span>{item.variant.size} · {item.variant.color}</span>
                        <span>{item.product.price}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="order-shipping">
                <h4>Shipping Address</h4>
                <p>{order.shipping.name}</p>
                <p>{order.shipping.address}</p>
                <p>{order.shipping.city}, {order.shipping.country}</p>
              </div>

              <div className="order-actions">
                <Link className="secondary-button" to="/shop">
                  Shop Again
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}