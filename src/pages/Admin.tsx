import { useState, useEffect } from 'react'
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

export default function Admin() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    image_url: '',
    category: 'Campus Essentials',
    stock_quantity: ''
  })

  useEffect(() => {
    fetchProducts()
  }, [])

  const fetchProducts = async () => {
    try {
      setLoading(true)
      const response = await apiService.getProducts()
      setProducts(response.products)
    } catch (error) {
      console.error('Error fetching products:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const productData = {
        name: formData.name,
        description: formData.description,
        price: formData.price,
        image_url: formData.image_url,
        category: formData.category,
        stock_quantity: parseInt(formData.stock_quantity) || 0
      }

      if (editingProduct) {
        await apiService.updateProduct(editingProduct.id, productData)
      } else {
        await apiService.createProduct(productData)
      }

      setShowForm(false)
      setEditingProduct(null)
      resetForm()
      fetchProducts()
    } catch (error) {
      console.error('Error saving product:', error)
    }
  }

  const handleEdit = (product: Product) => {
    setEditingProduct(product)
    setFormData({
      name: product.name,
      description: product.description,
      price: product.price.toString(),
      image_url: product.image_url,
      category: product.category,
      stock_quantity: product.stock_quantity.toString()
    })
    setShowForm(true)
  }

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await apiService.deleteProduct(id)
        fetchProducts()
      } catch (error) {
        console.error('Error deleting product:', error)
      }
    }
  }

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      price: '',
      image_url: '',
      category: 'Campus Essentials',
      stock_quantity: ''
    })
  }

  const cancelEdit = () => {
    setShowForm(false)
    setEditingProduct(null)
    resetForm()
  }

  if (loading) {
    return (
      <section className="shop">
        <div className="container">
          <div className="loading">Loading products...</div>
        </div>
      </section>
    )
  }

  return (
    <section className="shop">
      <div className="container">
        <header className="shop-header">
          <h1>Product Management</h1>
          <p>Manage your store's products</p>
          <button
            className="primary-button"
            onClick={() => setShowForm(true)}
          >
            Add New Product
          </button>
        </header>

        {showForm && (
          <div className="product-form-overlay">
            <div className="product-form">
              <h2>{editingProduct ? 'Edit Product' : 'Add New Product'}</h2>
              <form onSubmit={handleSubmit}>
                <label>
                  Product Name
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    required
                  />
                </label>

                <label>
                  Description
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                    required
                  />
                </label>

                <label>
                  Price (৳)
                  <input
                    type="number"
                    step="0.01"
                    value={formData.price}
                    onChange={(e) => setFormData({...formData, price: e.target.value})}
                    required
                  />
                </label>

                <label>
                  Image URL
                  <input
                    type="url"
                    value={formData.image_url}
                    onChange={(e) => setFormData({...formData, image_url: e.target.value})}
                    placeholder="https://example.com/image.jpg"
                    required
                  />
                </label>

                <label>
                  Category
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({...formData, category: e.target.value})}
                  >
                    <option value="Campus Essentials">Campus Essentials</option>
                    <option value="Formal Wear for Men">Formal Wear for Men</option>
                    <option value="Formal Wear for Women">Formal Wear for Women</option>
                    <option value="Accessories">Accessories</option>
                    <option value="Footwear">Footwear</option>
                  </select>
                </label>

                <label>
                  Stock Quantity
                  <input
                    type="number"
                    value={formData.stock_quantity}
                    onChange={(e) => setFormData({...formData, stock_quantity: e.target.value})}
                    required
                  />
                </label>

                <div className="form-actions">
                  <button type="button" className="secondary-button" onClick={cancelEdit}>
                    Cancel
                  </button>
                  <button type="submit" className="primary-button">
                    {editingProduct ? 'Update Product' : 'Add Product'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        <div className="admin-products-grid">
          {products.map((product) => (
            <div key={product.id} className="admin-product-card">
              <div className="product-image">
                <img src={product.image_url} alt={product.name} />
              </div>
              <div className="product-info">
                <h3>{product.name}</h3>
                <p className="price">৳{product.price}</p>
                <p className="category">{product.category}</p>
                <p className="stock">Stock: {product.stock_quantity}</p>
                <div className="product-actions">
                  <button
                    className="secondary-button"
                    onClick={() => handleEdit(product)}
                  >
                    Edit
                  </button>
                  <button
                    className="danger-button"
                    onClick={() => handleDelete(product.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}