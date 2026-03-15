import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { apiService } from '../services/api'

type Order = {
  id: number
  user_id: number
  total_amount: number
  shipping_address: string
  status: string
  created_at: string
  updated_at: string
  items: Array<{
    product_id: string
    quantity: number
    price: number
    product: {
      name: string
      image_url: string
    }
  }>
}

export default function OrderHistory() {
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true)
        const response = await apiService.getOrders()
        setOrders(response.orders)
      } catch (err) {
        console.error('Error fetching orders:', err)
        setError('Failed to load orders. Please make sure you are logged in.')
      } finally {
        setLoading(false)
      }
    }

    fetchOrders()
  }, [])

  if (loading) {
    return (
      <section className="shop">
        <div className="container">
          <div className="loading">Loading orders...</div>
        </div>
      </section>
    )
  }

  if (error) {
    return (
      <section className="shop">
        <div className="container">
          <h1>Order History</h1>
          <p className="error">{error}</p>
          <Link className="primary-button" to="/shop">
            Start Shopping
          </Link>
        </div>
      </section>
    )
  }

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
                <div className="order-info">
                  <h3>Order #{order.id}</h3>
                  <p className="order-date">
                    {new Date(order.created_at).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </p>
                  <div className="order-status">
                    <span className={`status-badge status-${order.status.toLowerCase()}`}>
                      {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                    </span>
                    {order.updated_at !== order.created_at && (
                      <span className="status-updated">
                        Updated: {new Date(order.updated_at).toLocaleDateString()}
                      </span>
                    )}
                  </div>
                </div>
                <div className="order-total">
                  <span className="total-label">Total</span>
                  <span className="total-amount">৳{order.total_amount.toFixed(2)}</span>
                </div>
              </div>

              <div className="order-items">
                {order.items.map((item, index) => (
                  <div key={index} className="order-item">
                    <div className="order-item-image">
                      <img
                        src={item.product.image_url}
                        alt={item.product.name}
                      />
                    </div>
                    <div className="order-item-details">
                      <h4>{item.product.name}</h4>
                      <div className="order-item-meta">
                        <span>Qty: {item.quantity}</span>
                        <span>৳{(item.price * item.quantity).toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="order-shipping">
                <h4>Shipping Address</h4>
                <p>{order.shipping_address.split('\n').map((line, i) => (
                  <span key={i}>{line}<br /></span>
                ))}</p>
              </div>

              <div className="order-timeline">
                <h4>Order Timeline</h4>
                <div className="timeline">
                  <div className={`timeline-item ${order.status === 'pending' || order.status === 'processing' || order.status === 'shipped' || order.status === 'delivered' ? 'completed' : ''}`}>
                    <div className="timeline-marker"></div>
                    <div className="timeline-content">
                      <h5>Order Placed</h5>
                      <p>{new Date(order.created_at).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <div className={`timeline-item ${order.status === 'processing' || order.status === 'shipped' || order.status === 'delivered' ? 'completed' : ''}`}>
                    <div className="timeline-marker"></div>
                    <div className="timeline-content">
                      <h5>Processing</h5>
                      <p>Your order is being prepared</p>
                    </div>
                  </div>
                  <div className={`timeline-item ${order.status === 'shipped' || order.status === 'delivered' ? 'completed' : ''}`}>
                    <div className="timeline-marker"></div>
                    <div className="timeline-content">
                      <h5>Shipped</h5>
                      <p>Order has been shipped</p>
                    </div>
                  </div>
                  <div className={`timeline-item ${order.status === 'delivered' ? 'completed' : ''}`}>
                    <div className="timeline-marker"></div>
                    <div className="timeline-content">
                      <h5>Delivered</h5>
                      <p>Order delivered successfully</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="order-actions">
                <Link className="secondary-button" to="/shop">
                  Shop Again
                </Link>
                <button className="primary-button" onClick={() => {/* TODO: Implement reorder */}}>
                  Reorder
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}