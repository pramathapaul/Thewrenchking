import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

import Home from './pages/Home';
import Services from './pages/Services';
import Reviews from './pages/Reviews';
import Bikes from './pages/Bikes';
import BikeDetails from './pages/BikeDetails'; // ✅ Import the details page

function App() {
  return (
    <Router>
      <div className="d-flex flex-column min-vh-100">
        <Navbar />

        <main className="flex-fill">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/reviews" element={<Reviews />} />
            <Route path="/bikes" element={<Bikes />} />
            <Route path="/bike-details" element={<BikeDetails />} /> {/* ✅ Add this route */}
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
