import { useEffect, useState } from 'react';
import axios from 'axios';
import BikeCard from '../components/BikeCard';
import './Bikes.css';

function Bikes() {
  const [bikes, setBikes] = useState([]);

  useEffect(() => {
    // Fetch bikes from backend
    axios.get('https://wrenchking-backend-1.onrender.com/api/bikes')
      .then((res) => setBikes(res.data))
      .catch((err) => console.error('Error fetching bikes:', err));
  }, []);

  return (
    <div className="used-bikes-page">
      <div className="used-bikes-banner text-white d-flex align-items-center justify-content-center">
        <h1 className="fw-bold display-5">Used Bikes for Sale</h1>
      </div>

      <div className="container my-5">
        <div className="row">
          {bikes.map((bike, index) => (
            <div className="col-md-6 col-lg-4 mb-4" key={index}>
              <BikeCard {...bike} />
            </div>
          ))}
        </div>
        <p className="text-center mt-4 text-muted">More bikes available at our garage.</p>
      </div>
    </div>
  );
}

export default Bikes;
