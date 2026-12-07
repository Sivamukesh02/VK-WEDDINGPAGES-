import React from 'react';
import { Link } from 'react-router-dom';
import './Shopcard.css';

function Shopcard({ shop }) {
  return (
    <Link to={`/vendorDetails/${shop.id}`} className="shop-card-link">
      <div className="shop-card">
        <h3 className="shop-name">{shop.name}</h3>

        <div className="shop-meta">
          <p>
            <i className="bi bi-geo-alt-fill"></i> {shop.location}
          </p>
          <p>
            <i className="bi bi-star-fill"></i> {shop.rating}
          </p>
        </div>

        <div className="shop-bottom">
          <span className="view-btn">
            View Details & Packages <i className="bi bi-arrow-right"></i>
          </span>
          <p className="shop-contact">
            <i className="bi bi-telephone-fill"></i> Contact: {shop.phone}
          </p>
        </div>
      </div>
    </Link>
  );
}

export default Shopcard;