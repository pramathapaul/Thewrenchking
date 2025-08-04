import React from 'react';
import { useNavigate } from 'react-router-dom';
import './BikeCard.css';

function BikeCard({ name, image, description, price, status = 'Available', rto = '', ...rest }) {
  const navigate = useNavigate();

  const handleDetails = () => {
    navigate('/bike-details', {
      state: {
        bike: {
          name,
          image,
          description,
          price,
          status,
          rto,
          ...rest
        }
      }
    });
  };

  return (
    <div className="card h-100 shadow-sm border-0">
      <img
        src={image}
        alt={name}
        className="card-img-top"
        style={{ height: '250px', objectFit: 'cover' }}
      />
      <div className="card-body">
        <h5 className="card-title">{name}</h5>
        <p className="card-text text-muted">
          {description?.length > 40 ? description.slice(0, 40) + '...' : description}
        </p>
        <p className="fw-bold">Price: {price}</p>
        <p className={`badge ${status === 'Sold Out' ? 'bg-danger' : 'bg-success'}`}>{status}</p>

        <button
          className="btn btn-warning w-100 mt-2"
          onClick={handleDetails}
        >
          More Information
        </button>
      </div>
    </div>
  );
}

export default BikeCard;
