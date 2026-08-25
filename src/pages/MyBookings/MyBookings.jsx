import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './MyBookings.css';

function MyBookings() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    loadBookings();
  }, []);

  const loadBookings = () => {
    try {
      const raw = localStorage.getItem('interiorspace_bookings');
      if (raw) {
        setBookings(JSON.parse(raw));
      }
    } catch (e) {
      console.error('Error loading bookings from localStorage:', e);
    }
  };

  const handleCancelBooking = (bookingId) => {
    if (window.confirm('Are you sure you want to cancel this design consultation?')) {
      try {
        const updated = bookings.filter((b) => b.id !== bookingId);
        localStorage.setItem('interiorspace_bookings', JSON.stringify(updated));
        setBookings(updated);
      } catch (e) {
        console.error('Error deleting booking:', e);
      }
    }
  };

  return (
    <div className="bookings-dashboard-page bg-warm py-5">
      <div className="container" style={{ maxWidth: '840px' }}>
        
        {/* Header Area */}
        <div className="d-flex align-items-center justify-content-between mb-4 flex-wrap gap-2">
          <div>
            <span className="text-uppercase text-accent letter-spacing-widest fs-8 fw-bold d-block mb-1">
              Client Portal
            </span>
            <h1 className="h3 text-serif text-main fw-bold mb-0">My Consultations</h1>
          </div>
          <Link to="/contact" className="btn btn-luxury py-2 px-4 fs-7 font-heading">
            BOOK NEW CONSULTATION
          </Link>
        </div>

        {/* Bookings List */}
        {bookings.length === 0 ? (
          <div className="card-luxury p-5 text-center bg-white shadow-subtle border">
            <span className="fs-1 d-block mb-3">📅</span>
            <h2 className="h4 text-serif text-main fw-bold mb-3">No Consultations Found</h2>
            <p className="text-muted mb-4 lead" style={{ fontSize: '0.95rem' }}>
              You haven't scheduled any interior design consultations yet.
            </p>
            <Link to="/contact" className="btn btn-luxury px-5 py-3 fs-7">
              Schedule A Consultation
            </Link>
          </div>
        ) : (
          <div className="d-flex flex-column gap-4">
            {bookings.map((b) => (
              <div key={b.id} className="card-luxury p-4 bg-white border shadow-subtle position-relative">
                
                {/* ID and Status badge */}
                <div className="d-flex justify-content-between align-items-center border-bottom pb-2 mb-3 flex-wrap gap-2">
                  <div>
                    <span className="text-muted fs-8 font-heading fw-bold">ID: {b.id}</span>
                  </div>
                  <div className="d-flex align-items-center gap-2">
                    <span className="badge bg-success-light text-success fs-8 px-2 py-1 rounded">
                      Confirmed
                    </span>
                    <button
                      type="button"
                      className="btn btn-sm btn-outline-danger fs-8 py-1 px-2 border-0"
                      onClick={() => handleCancelBooking(b.id)}
                      title="Cancel Consultation Appointment"
                    >
                      Cancel Consultation
                    </button>
                  </div>
                </div>

                {/* Details Grid */}
                <div className="row g-3">
                  <div className="col-md-6">
                    <span className="d-block text-muted fs-8 text-uppercase fw-semibold mb-1">Design Studio</span>
                    <h3 className="h6 text-serif text-main fw-bold mb-0">{b.companyName}</h3>
                    <span className="text-muted fs-8">Location: {b.city}</span>
                  </div>

                  <div className="col-md-6">
                    <span className="d-block text-muted fs-8 text-uppercase fw-semibold mb-1">Schedule</span>
                    <span className="text-accent fw-bold fs-7 d-block">{b.date}</span>
                    <span className="text-muted fs-8 d-block">{b.time}</span>
                  </div>

                  <div className="col-md-6">
                    <span className="d-block text-muted fs-8 text-uppercase fw-semibold mb-1">Design Space & Specs</span>
                    <span className="text-main fw-semibold fs-7 d-block">{b.designCategory}</span>
                    <span className="text-muted fs-8 d-block">
                      {b.propertyType} &bull; {b.projectType} &bull; {b.budget}
                    </span>
                  </div>

                  <div className="col-md-6">
                    <span className="d-block text-muted fs-8 text-uppercase fw-semibold mb-1">Materials Configured</span>
                    <div className="d-flex flex-wrap gap-1 mt-1">
                      {b.materials && b.materials.length > 0 ? (
                        b.materials.map((m, idx) => (
                          <span key={idx} className="badge bg-warm border text-main fs-8 px-2 py-1">
                            {m}
                          </span>
                        ))
                      ) : (
                        <span className="text-muted fs-8">None selected</span>
                      )}
                    </div>
                  </div>

                  <div className="col-12">
                    <span className="d-block text-muted fs-8 text-uppercase fw-semibold mb-1">Project Details</span>
                    <p className="text-muted fs-7 mb-0 p-2 rounded bg-warm border" style={{ whiteSpace: 'pre-wrap' }}>
                      {b.description}
                    </p>
                  </div>
                </div>

              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}

export default MyBookings;
