import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';

// Styling dependencies
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import './styles/global.css';

// Layout components
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';

// Pages
import Home from './pages/Home/Home';
import Designs from './pages/Designs/Designs';
import DesignDetails from './pages/DesignDetails/DesignDetails';
import Companies from './pages/Companies/Companies';
import Materials from './pages/Materials/Materials';
import MaterialCategory from './pages/MaterialCategory/MaterialCategory';
import MaterialDetails from './pages/MaterialDetails/MaterialDetails';
import BookConsultation from './pages/BookConsultation/BookConsultation';
import BookingConfirmation from './pages/BookingConfirmation/BookingConfirmation';
import MyBookings from './pages/MyBookings/MyBookings';
import CompanyProfile from './pages/CompanyProfile/CompanyProfile';
import Register from './pages/Register/Register';
import Login from './pages/Login/Login';
import Profile from './pages/Profile/Profile';
import CompanyComparison from './pages/CompanyComparison/CompanyComparison';
import About from './pages/About/About';
import Services from './pages/Services/Services';

// Premium Coming Soon fallback page for sub-navigation paths
function ComingSoonPage({ title }) {
  return (
    <div className="bg-warm d-flex align-items-center justify-content-center" style={{ minHeight: '60vh', padding: '4rem 0' }}>
      <div className="text-center py-5 container" style={{ maxWidth: '600px' }}>
        <span className="text-uppercase text-accent letter-spacing-widest fs-7 fw-semibold d-block mb-3">
          Project Showcase
        </span>
        <h1 className="display-5 text-serif fw-bold text-main mb-3">{title}</h1>
        <div className="w-25 mx-auto bg-accent mb-4" style={{ height: '2px' }}></div>
        <p className="text-muted mb-4 lead" style={{ fontSize: '1rem' }}>
          This page represents a feature of the InteriorSpace Booking Platform that will be fully implemented in the next phase of construction.
        </p>
        <a href="/" className="btn btn-luxury">Return to Homepage</a>
      </div>
    </div>
  );
}

// Helper component to scroll to top on every route change
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/designs" element={<Designs />} />
          <Route path="/designs/:id" element={<DesignDetails />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/designers" element={<Companies defaultView="designers" />} />
          <Route path="/companies" element={<Companies defaultView="companies" />} />
          <Route path="/companies/:id" element={<CompanyProfile />} />
          <Route path="/compare" element={<CompanyComparison />} />
          <Route path="/materials" element={<Materials />} />
          <Route path="/materials/:category" element={<MaterialCategory />} />
          <Route path="/materials/:category/:id" element={<MaterialDetails />} />
          <Route path="/contact" element={<BookConsultation />} />
          <Route path="/booking-confirmation" element={<BookingConfirmation />} />
          <Route path="/my-bookings" element={<MyBookings />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/privacy" element={<ComingSoonPage title="Privacy Policy" />} />
          <Route path="/terms" element={<ComingSoonPage title="Terms & Conditions" />} />
          {/* Fallback Catch-all Route */}
          <Route path="*" element={<ComingSoonPage title="Page Not Found" />} />
        </Routes>
      </main>
      <Footer />
    </Router>
  );
}

export default App;

