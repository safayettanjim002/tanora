import './Skeleton.css'

export const ProductSkeleton = () => (
  <article className="product-card skeleton">
    <div className="product-thumb skeleton-image"></div>
    <div className="product-info">
      <div className="skeleton-text skeleton-title"></div>
      <div className="skeleton-text skeleton-description"></div>
      <div className="product-meta">
        <div className="skeleton-text skeleton-price"></div>
        <div className="product-actions">
          <div className="skeleton-button"></div>
          <div className="skeleton-button"></div>
        </div>
      </div>
    </div>
  </article>
)

export const OrderSkeleton = () => (
  <div className="order-card skeleton">
    <div className="order-header">
      <div>
        <div className="skeleton-text skeleton-title" style={{ width: '120px' }}></div>
        <div className="skeleton-text" style={{ width: '150px', marginTop: '8px' }}></div>
        <div className="skeleton-text" style={{ width: '80px', marginTop: '4px' }}></div>
      </div>
      <div className="skeleton-text" style={{ width: '100px' }}></div>
    </div>
    <div className="order-items">
      <div className="order-item">
        <div className="order-item-image skeleton-image"></div>
        <div className="order-item-details">
          <div className="skeleton-text skeleton-title"></div>
          <div className="skeleton-text" style={{ width: '60px' }}></div>
        </div>
      </div>
    </div>
  </div>
)

export const ProfileSkeleton = () => (
  <div className="profile-card skeleton">
    <div className="profile-header">
      <div className="profile-avatar">
        <div className="avatar-placeholder skeleton-circle"></div>
      </div>
      <div className="profile-info">
        <div className="skeleton-text skeleton-title" style={{ width: '150px' }}></div>
        <div className="skeleton-text" style={{ width: '120px' }}></div>
        <div className="skeleton-text" style={{ width: '100px' }}></div>
      </div>
    </div>
    <div className="profile-actions">
      <div className="skeleton-button"></div>
      <div className="skeleton-button"></div>
    </div>
  </div>
)