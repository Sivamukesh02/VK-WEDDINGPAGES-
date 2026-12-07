import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { servicesData } from '../data/servicesData';
import './VendorDetails.css';

function VendorDetails() {
  const { vendorId } = useParams();

  let selectedShop = null;
  let selectedService = null;
  let serviceKey = '';

  Object.keys(servicesData).forEach((key) => {
    const found = servicesData[key].shops.find((item) => item.id === vendorId);
    if (found) {
      selectedShop = found;
      selectedService = servicesData[key];
      serviceKey = key;
    }
  });

  if (!selectedShop) {
    return (
      <div style={{ textAlign: 'center', padding: '50px' }}>
        <h2>Shop Details Not Found</h2>
        <Link to="/">Back</Link>
      </div>
    );
  }

  return (
    <div className="details-page">
      {/* back to the same service list */}
      <Link to={`/vendors/${serviceKey}`} className="back-link">
        <i className="bi bi-arrow-left"></i> Back to Shop List
      </Link>

      <div className="details-body">
        {/* left side: same service image */}
        <div className="left-image-box">
          <img
            src={selectedShop.image}
            alt={selectedShop.name}
            className="left-image"
          />
        </div>

        <div className="right-details">
          <h1 className="shop-title">{selectedShop.name}</h1>

          <div className="info-rows">
            <p>
              <strong>Owner Name:</strong> {selectedShop.owner}
            </p>
            <p>
              <strong>Contact:</strong> {selectedShop.phone}
            </p>
            <p>
              <strong>Area:</strong> {selectedShop.area}, {selectedShop.location}
            </p>
            <p>
              <strong>Rating:</strong> {selectedShop.rating}
            </p>
          </div>

          <h3 className="section-heading">About Shop</h3>
          <p className="section-text">{selectedShop.about}</p>

          <h3 className="section-heading">Service</h3>
          <p className="section-text">{selectedService.serviceInfo}</p>

          <h3 className="section-heading">Wedding Packages & Menu</h3>
          {selectedShop.packages.map((pkg, index) => (
            <div className="package-box" key={index}>
              <div className="package-top">
                <h4 className="package-name">{pkg.name}</h4>
                <span className="package-price">{pkg.price}</span>
              </div>
              <ul className="package-items">
                {pkg.items.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          ))}

          <Link to={`/BookingForm/${selectedShop.id}`} className="request-btn">
            Request Quotation
          </Link>
        </div>
      </div>
    </div>
  );
}

export default VendorDetails;