// src/pages/BikeDetails.jsx
import { useLocation, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import './BikeDetails.css';

function BikeDetails() {
  const location = useLocation();
  const navigate = useNavigate();
  const bike = location.state?.bike;

  const [mainImage, setMainImage] = useState(bike?.images?.[0]);

  if (!bike) {
    return (
      <div className="container py-5 text-center">
        <h2>Bike details not found.</h2>
        <button className="btn btn-secondary mt-3" onClick={() => navigate(-1)}>🔙 Go Back</button>
      </div>
    );
  }

  return (
    <div className="container py-5">
      {/* 🖼 Main Preview Image */}
      <div className="text-center mb-4">
        <img
          src={mainImage}
          alt="Main Bike"
          className="main-bike-image"
        />
      </div>

      {/* 📸 Thumbnail Gallery */}
      <div className="row justify-content-center mb-4">
        {bike.images?.map((img, index) => (
          <div className="col-3 col-md-2 mb-2" key={index}>
            <img
              src={img}
              alt={`Thumbnail ${index + 1}`}
              className={`thumbnail-image ${img === mainImage ? 'active' : ''}`}
              onClick={() => setMainImage(img)}
            />
          </div>
        ))}
      </div>

      {/* ℹ️ Info Section */}
      <div className="bg-light p-4 rounded shadow-sm">
        <h2 className="mb-3">{bike.name}</h2>
        <p><strong>Model:</strong> {bike.model}</p>
        <p><strong>Year:</strong> {bike.year}</p>
        <p><strong>Owner:</strong> {bike.owner}</p>
        <p><strong>Rto:</strong> {bike.rto}</p>
        <p><strong>Kilometers:</strong> {bike.kms}</p>
        <p><strong>Status:</strong> <span className={`fw-bold ${bike.status === 'Sold Out' ? 'text-danger' : 'text-success'}`}>{bike.status}</span></p>
        <p><strong>Description:</strong> {bike.description}</p>
        <p className="fs-5 fw-bold text-success">Price: {bike.price}</p>

        <button
          className="btn btn-warning px-4 mt-3"
          disabled={bike.status === 'Stock Out'}
          onClick={() => window.location.href = `tel:${bike.phone}`}
        >
          {bike.status === 'Stock Out' ? '🚫 Stock Out' : '📞 Call to Buy'}
        </button>
      </div>
    </div>
  );
}

export default BikeDetails;
