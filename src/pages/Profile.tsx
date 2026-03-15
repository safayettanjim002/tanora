import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { apiService } from '../services/api'

interface User {
  id: number
  name: string
  email: string
  created_at: string
}

export default function Profile() {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [updating, setUpdating] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [editMode, setEditMode] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: ''
  })
  const navigate = useNavigate()

  useEffect(() => {
    loadUserProfile()
  }, [])

  const loadUserProfile = async () => {
    try {
      setLoading(true)
      const response = await apiService.getProfile()
      setUser(response.user)
      setFormData({
        name: response.user.name,
        email: response.user.email
      })
    } catch (err: any) {
      if (err.message.includes('Unauthorized')) {
        localStorage.removeItem('auth_token')
        localStorage.removeItem('user')
        navigate('/login')
      } else {
        setError('Failed to load profile')
      }
    } finally {
      setLoading(false)
    }
  }

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault()
    setUpdating(true)
    setError('')
    setSuccess('')

    try {
      // For now, we'll just update the local state since the backend doesn't have a profile update endpoint yet
      // In a real app, you'd call apiService.updateProfile(formData)
      setUser(prev => prev ? { ...prev, name: formData.name, email: formData.email } : null)
      setSuccess('Profile updated successfully!')
      setEditMode(false)
    } catch (err: any) {
      setError(err.message || 'Failed to update profile')
    } finally {
      setUpdating(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('auth_token')
    localStorage.removeItem('user')
    navigate('/')
  }

  if (loading) {
    return (
      <section className="shop">
        <div className="container">
          <div className="loading">Loading profile...</div>
        </div>
      </section>
    )
  }

  if (!user) {
    return (
      <section className="shop">
        <div className="container">
          <div className="error">Unable to load profile. Please log in again.</div>
          <button
            className="primary-button"
            onClick={() => navigate('/login')}
            style={{ marginTop: '20px' }}
          >
            Go to Login
          </button>
        </div>
      </section>
    )
  }

  return (
    <section className="shop">
      <div className="container">
        <div className="profile-container">
          <h1>My Profile</h1>

          {error && <div className="error-message">{error}</div>}
          {success && <div className="success-message">{success}</div>}

          <div className="profile-card">
            <div className="profile-header">
              <div className="profile-avatar">
                <div className="avatar-placeholder">
                  {user.name.charAt(0).toUpperCase()}
                </div>
              </div>
              <div className="profile-info">
                <h2>{user.name}</h2>
                <p>{user.email}</p>
                <p className="member-since">
                  Member since {new Date(user.created_at).toLocaleDateString()}
                </p>
              </div>
            </div>

            <div className="profile-actions">
              <button
                className="secondary-button"
                onClick={() => setEditMode(!editMode)}
              >
                {editMode ? 'Cancel Edit' : 'Edit Profile'}
              </button>
              <button
                className="danger-button"
                onClick={handleLogout}
              >
                Logout
              </button>
            </div>

            {editMode && (
              <form onSubmit={handleUpdateProfile} className="profile-form">
                <div className="form-group">
                  <label htmlFor="name">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="primary-button"
                  disabled={updating}
                  style={{ width: '100%', marginTop: '20px' }}
                >
                  {updating ? 'Updating...' : 'Update Profile'}
                </button>
              </form>
            )}
          </div>

          <div className="profile-stats">
            <div className="stat-card">
              <h3>Orders</h3>
              <p className="stat-number">0</p>
              <p className="stat-label">Total orders placed</p>
            </div>
            <div className="stat-card">
              <h3>Spent</h3>
              <p className="stat-number">৳0</p>
              <p className="stat-label">Total amount spent</p>
            </div>
            <div className="stat-card">
              <h3>Member</h3>
              <p className="stat-number">
                {Math.floor((Date.now() - new Date(user.created_at).getTime()) / (1000 * 60 * 60 * 24))}
              </p>
              <p className="stat-label">Days as member</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}