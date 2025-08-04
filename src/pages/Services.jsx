// src/pages/Services.jsx
import { useState } from 'react';
import './Services.css';
import { Modal, Button } from 'react-bootstrap';

function Services() {
  const [selectedService, setSelectedService] = useState(null);

  const services = [
    {
      title: 'Service',
      image: '/services/service.jpeg',
      description: '',
      cost: '₹499+',
    },
    {
      title: 'Oil Change',
      image: 'https://images.pexels.com/photos/27704018/pexels-photo-27704018.jpeg',
      description: 'Premium engine oil and filter replacement. Recommended every 3,000 km.',
      cost: '*(Based On Model and Engine Oil)',
    },
    {
      title: 'Bike Wash & Polish',
      image: '/services/wash.png',
      description: 'Exterior foam wash and polish with premium wax.',
      cost: '₹349 | ₹599',
    },
    {
      title: 'Premium Package',
      image: '/services/peck.jpeg',
      description: 'Foam Wash, Polish, Chain Clean, Chain Lube and 100Rs off On First Service.',
      cost: '₹299',
    },
    {
      title: 'Tyre & Tube Price',
      image: 'https://images.pexels.com/photos/3806252/pexels-photo-3806252.jpeg',
      description: 'Tube replacement, tyre inspection, and pressure check.',
      cost: '*(Based On Bike and Tyre Tube Model)',
    },
    {
      title: 'Electrical Diagnostics BS6',
      image: 'https://images.pexels.com/photos/13065692/pexels-photo-13065692.jpeg',
      description: 'Battery, wiring, horn, and lighting system diagnosis.',
      cost: '₹400+',
    },
  ];

  return (
    <div className="services-page">
      {/* 🔰 Banner */}
      <div className="services-banner text-white d-flex align-items-center justify-content-center">
        <h1 className="fw-bold display-5">Our Bike Services & Pricing</h1>
      </div>

      {/* 💼 Services Grid */}
      <div className="container my-5">
        <div className="row">
          {services.map((service, index) => (
            <div className="col-md-4 mb-4" key={index}>
              <div className="card service-card h-100 text-center shadow-sm border-0 p-2">
                <div className="card-body">
                  <div className="mb-3">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="service-icon img-fluid"
                      style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '10px' }}
                    />
                  </div>
                  <h5 className="card-title">{service.title}</h5>
                  <p className="text-muted">{service.description.slice(0, 40)}...</p>
                  <p className="text-dark fw-bold">{service.cost}</p>
                  <button
                    className="btn btn-warning mt-2"
                    onClick={() => setSelectedService(service)}
                  >
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 📦 Modal Popup */}
      <Modal
        show={selectedService !== null}
        onHide={() => setSelectedService(null)}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>{selectedService?.title}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <img
            src={selectedService?.image}
            alt={selectedService?.title}
            className="img-fluid mb-3"
            style={{ borderRadius: '10px' }}
          />
          <p>{selectedService?.description}</p>
          <p><strong></strong> {selectedService?.cost}</p>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setSelectedService(null)}>
            Close
          </Button>
          <Button href="tel:+919051996999" className="btn btn-warning">Confirm Booking</Button>
        </Modal.Footer>
      </Modal>
    </div>
  ); 
}

export default Services;
