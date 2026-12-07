import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { servicesData } from '../data/servicesData';
import './BookingForm.css';

function BookingForm() {
  const { vendorId } = useParams();
  const navigate = useNavigate();

  // find the shop and the service it belongs to
  let bookedShop = null;
  let serviceKey = '';

  Object.keys(servicesData).forEach((key) => {
    const found = servicesData[key].shops.find((item) => item.id === vendorId);
    if (found) {
      bookedShop = found;
      serviceKey = key;
    }
  });

  const [formData, setFormData] = useState({
    yourName: '',
    functionName: '',
    city: '',
    place: '',
    functionDate: '',
    guestCount: '',
    phone: '',
    anotherPhone: '',
    specialRequirements: '',
    message: '',
  });

  // update the value when user types
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Booking Confirmed for ${bookedShop ? bookedShop.name : vendorId}!`);
    navigate('/');
  };

  return (
    <div className="booking-page">
      <div className="booking-box">
        <Link to={`/vendorDetails/${vendorId}`} className="back-link">
          <i className="bi bi-arrow-left"></i> Back
        </Link>

        <h1 className="booking-title">Confirm Your Booking</h1>
        {bookedShop && <p className="vendor-name-line">{bookedShop.name}</p>}

        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-field">
              <label>Your Name</label>
              <input
                type="text"
                name="yourName"
                placeholder="Enter your name"
                value={formData.yourName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-field">
              <label>Function Name</label>
              <input
                type="text"
                name="functionName"
                placeholder="Wedding, Engagement..."
                value={formData.functionName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-field">
              <label>Location (City)</label>
              <input
                type="text"
                name="city"
                placeholder="Enter city"
                value={formData.city}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-field">
              <label>Place</label>
              <input
                type="text"
                name="place"
                placeholder="Hall or venue name"
                value={formData.place}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-field">
              <label>Function Date</label>
              <input
                type="date"
                name="functionDate"
                value={formData.functionDate}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-field">
              <label>Expected Guest Count</label>
              <input
                type="number"
                name="guestCount"
                placeholder="Example: 200"
                value={formData.guestCount}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-field">
              <label>Phone Number</label>
              <input
                type="tel"
                name="phone"
                placeholder="Enter phone number"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-field">
              <label>Another Number</label>
              <input
                type="tel"
                name="anotherPhone"
                placeholder="Enter another number"
                value={formData.anotherPhone}
                onChange={handleChange}
              />
            </div>

            {/* full width boxes */}
            <div className="form-field full-width">
              <label>Special Requirements</label>
              <textarea
                name="specialRequirements"
                rows="2"
                placeholder="Write your special requirements"
                value={formData.specialRequirements}
                onChange={handleChange}
              />
            </div>

            <div className="form-field full-width">
              <label>Message</label>
              <textarea
                name="message"
                rows="2"
                placeholder="Write your message"
                value={formData.message}
                onChange={handleChange}
              />
            </div>
          </div>

          <button type="submit" className="confirm-btn">
            Confirm Booking
          </button>
        </form>
      </div>
    </div>
  );
}

export default BookingForm;