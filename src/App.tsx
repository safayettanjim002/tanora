import { Link, Route, Routes } from 'react-router-dom'
import heroImg from './assets/hero.png'
import './App.css'
import { CartProvider, useCart } from './context/CartContext'
import { ToastProvider } from './context/ToastContext'
import { WishlistProvider, useWishlist } from './context/WishlistContext'
import ErrorBoundary from './components/ErrorBoundary'
import Shop from './pages/Shop'
import ProductDetail from './pages/ProductDetail'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import OrderHistory from './pages/OrderHistory'
import Admin from './pages/Admin'
import Login from './pages/Login'
import Register from './pages/Register'
import Profile from './pages/Profile'
import Wishlist from './pages/Wishlist'

const collections = [
  {
    title: 'Campus Essentials',
    description: 'Everyday staples built for class and community.',
  },
  {
    title: 'Formal Wear for Men',
    description: 'Professional attire for presentations and interviews.',
  },
  {
    title: 'Formal Wear for Women',
    description: 'Elegant formal wear for campus events and occasions.',
  },
  {
    title: 'Campus Casuals for Men',
    description: 'Comfortable casual wear perfect for campus life.',
  },
  {
    title: 'Campus Casuals for Women',
    description: 'Stylish and comfortable casuals for women students.',
  },
  {
    title: 'Underwears for Men',
    description: 'Comfortable and quality underwear essentials.',
  },
  {
    title: 'Underwears for Women',
    description: 'Soft and supportive undergarments for women.',
  },
  {
    title: 'Footwears for Men',
    description: 'Comfortable and stylish shoes for campus walks.',
  },
  {
    title: 'Footwears for Women',
    description: 'Elegant and comfortable footwear for women.',
  },
  {
    title: 'Room Essentials for Campus Lover',
    description: 'Study essentials and dorm room must-haves.',
  },
  {
    title: 'Formal Combo for Students',
    description: 'Complete formal outfits for student presentations.',
  },
  {
    title: 'Formal Combo for Teachers',
    description: 'Professional attire for educators and professors.',
  },
  {
    title: 'Formal Combo for Women',
    description: 'Complete formal ensembles for women professionals.',
  },
  {
    title: 'Street Casual',
    description: 'Relaxed fits and bold prints ready for campus life.',
  },
]

function Header() {
  const { totalItems } = useCart()
  const { wishlist } = useWishlist()

  return (
    <header className="site-header">
      <div className="brand">
        <div className="brand-name">TANORA</div>
        <div className="brand-tagline">A Campusian Lifestyle</div>
      </div>
      <nav className="main-nav" aria-label="Primary">
        <Link to="/shop">Shop</Link>
        <a href="#collections">Collections</a>
        <a href="#story">Story</a>
        <a href="#lifestyle">Lifestyle</a>
        <Link to="/orders">Orders</Link>
        <Link to="/admin">Admin</Link>
        <Link to="/profile">Profile</Link>
        <Link to="/login">Login</Link>
        <Link to="/register">Register</Link>
        <Link className="wishlist-link" to="/wishlist">
          Wishlist{wishlist.length > 0 ? ` (${wishlist.length})` : ''}
        </Link>
        <Link className="cart-link" to="/cart">
          Cart{totalItems ? ` (${totalItems})` : ''}
        </Link>
      </nav>
    </header>
  )
}

function Home() {
  return (
    <div className="app">
      <Header />

      <main>
        <section id="hero" className="hero">
          <div className="hero-content">
            <h1>TANORA</h1>
            <p className="hero-subtitle">A Campusian Lifestyle</p>
            <h2>Own Your Campus Style.</h2>
            <p className="hero-tagline">Style That Speaks Before You Do.</p>
            <p className="hero-tagline">Tanora — Where Campus Meets Style.</p>
            <p className="hero-tagline">Dress Like You Belong at the Top.</p>
            <Link className="primary-button" to="/shop">
              Shop Collection
            </Link>
          </div>
          <div className="hero-image" aria-hidden="true">
            <img src={heroImg} alt="Model wearing Tanora campus fashion" />
          </div>
        </section>

        <section id="story" className="brand-story">
          <div className="container">
            <h2>Our Story</h2>
            <p>
              “Tanora was created for a new generation of campus leaders. We
              believe clothing should reflect ambition, confidence, and
              individuality.”
            </p>
          </div>
        </section>

        <section id="collections" className="collections">
          <div className="container">
            <h2>Collections</h2>
            <div className="collection-grid">
              {collections.map((item) => (
                <article key={item.title} className="collection-card">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="lifestyle" className="lifestyle">
          <div className="lifestyle-overlay">
            <div className="container">
              <h2>More Than Fashion. It's a Lifestyle.</h2>
              <p>Capture the campus energy with looks that move with you.</p>
            </div>
          </div>
        </section>

        <section className="cta">
          <div className="container">
            <h2>Start Your Tanora Journey Today.</h2>
            <Link className="primary-button" to="/shop">
              Explore Collection
            </Link>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <p>© {new Date().getFullYear()} Tanora. All rights reserved.</p>
      </footer>
    </div>
  )
}

function App() {
  return (
    <ErrorBoundary>
      <ToastProvider>
        <WishlistProvider>
          <CartProvider>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/shop/:productId" element={<ProductDetail />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/orders" element={<OrderHistory />} />
              <Route path="/admin" element={<Admin />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/wishlist" element={<Wishlist />} />
              <Route path="*" element={<Home />} />
            </Routes>
          </CartProvider>
        </WishlistProvider>
      </ToastProvider>
    </ErrorBoundary>
  )
}

export default App
