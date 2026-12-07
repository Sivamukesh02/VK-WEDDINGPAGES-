import React from 'react';
import { useParams } from 'react-router-dom';
import { servicesData } from '../data/servicesData';
import Shopcard from '../Components/Shopcard';
import './VendorList.css';

function VendorList() {
  const { serviceId } = useParams();
  const activeService = servicesData[serviceId || 'catering'];

  if (!activeService) {
    return <h2 style={{ textAlign: 'center', marginTop: '50px' }}>Service Not Found</h2>;
  }

  return (
    <div className="vendor-list-page">
      <h1 className="page-title">{activeService.serviceTitle}</h1>

      <div className="list-body">
        <div className="left-image-box">
          <img
            src={activeService.serviceImage}
            alt={activeService.serviceTitle}
            className="left-image"
          />
        </div>

        <div className="right-list">
          {activeService.shops.map((item, index) => (
            <Shopcard key={item.id} shop={item} index={index} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default VendorList;