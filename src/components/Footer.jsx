// src/components/Footer.jsx
function Footer() {
  return (
    <footer className="bg-dark text-white text-center text-lg-start mt-5 pt-4">
      <div className="container p-4">
        <div className="row">
          {/* Left Column: Logo + Heading side-by-side */}
          <div className="col-lg-6 col-md-12 mb-4 mb-md-0">
            {/* Logo + Heading Row */}
            <div className="d-flex align-items-center mb-3">
              <img
                src="/logo.jpeg" //  Place your logo in public folder
                alt="The Wrench King Logo"
                style={{ width: '50px', marginRight: '10px' }}
                className="rounded-circle"
              />
              <h5 className="text-uppercase text-warning mb-0">The Wrench King</h5>
            </div>

            <p>
              Your trusted motorcycle repair and resale partner. We specialize in servicing,
              customizing, and selling top-condition second-hand bikes.
            </p>
          </div>

          {/* Contact Info */}
          <div className="col-lg-3 col-md-6 mb-4 mb-md-0">
            <h5 className="text-uppercase">Contact</h5>
            <ul className="list-unstyled">
              <li>
                <a
                  href="https://www.google.com/maps/place/The+Wrench+King/@22.7122859,88.4801265,17z"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-decoration-none text-light"
                >
                  <i className="bi bi-geo-alt"></i> Charakdanga, Barasat, Kolkata
                </a>
              </li>
              <li><i className="bi bi-telephone"></i> +91 9051996999</li>
              <li><i className="bi bi-envelope"></i> thewrenchking00@gmail.com</li>
            </ul>
          </div>  

          {/*Social Media */}
          <div className="col-lg-3 col-md-6 mb-4 mb-md-0">
            <h5 className="text-uppercase">Follow Us</h5>
            <a target="_blank" href="https://www.facebook.com/profile.php?id=61561747965574" className="btn btn-outline-light btn-sm m-1"><i className="bi bi-facebook"></i></a>
            <a target="_blank" href="https://www.instagram.com/thewrenchking_99?utm_source=qr&igsh=NXF6YjEzeXFwOTRh" className="btn btn-outline-light btn-sm m-1"><i className="bi bi-instagram"></i></a>
            <a target="_blank" href="#" className="btn btn-outline-light btn-sm m-1"><i className="bi bi-youtube"></i></a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="text-center p-3 bg-secondary">
        © {new Date().getFullYear()} TheWrenchKing | All rights reserved | Design by Pramatha Paul  +91 7003823938
      </div>
    </footer>
  );
}

export default Footer;
