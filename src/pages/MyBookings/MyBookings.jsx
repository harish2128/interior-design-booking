import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getBookings, updateBooking, deleteBooking } from '../../services/api';
import './MyBookings.css';

function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    const userRaw = localStorage.getItem('interiorspace_current_user');
    let user = null;
    if (userRaw) {
      try {
        user = JSON.parse(userRaw);
        setCurrentUser(user);
      } catch (e) {
        console.error('Error parsing current user:', e);
      }
    }
    loadBookings(user);
  }, []);

  const loadBookings = (user) => {
    setLoading(true);
    getBookings()
      .then((data) => {
        let userBookings = data;
        if (user) {
          userBookings = data.filter(
            (b) =>
              (b.email && b.email.toLowerCase() === user.email.toLowerCase()) ||
              (b.userId && String(b.userId) === String(user.id))
          );
        }
        setBookings(userBookings);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message || 'Failed to load consultations.');
        setLoading(false);
      });
  };

  const handleCancelBooking = (bookingId) => {
    if (window.confirm('Are you sure you want to cancel this design consultation?')) {
      updateBooking(bookingId, { status: 'Cancelled' })
        .then(() => {
          setBookings((prev) =>
            prev.map((b) => (b.id === bookingId ? { ...b, status: 'Cancelled' } : b))
          );
        })
        .catch((err) => {
          alert('Failed to cancel consultation: ' + err.message);
        });
    }
  };

  const handleDeleteBooking = (bookingId) => {
    if (window.confirm('Are you sure you want to delete this booking? This action cannot be undone.')) {
      deleteBooking(bookingId)
        .then(() => {
          setBookings((prev) => prev.filter((b) => b.id !== bookingId));
        })
        .catch((err) => {
          alert('Failed to delete booking: ' + err.message);
        });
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
        {loading ? (
          <div className="card-luxury p-5 text-center bg-white shadow-subtle border">
            <div className="spinner-border text-accent mb-3" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="text-muted mb-0">Loading your consultations...</p>
          </div>
        ) : error ? (
          <div className="card-luxury p-5 text-center bg-white shadow-subtle border alert alert-danger" role="alert">
            <h4 className="alert-heading text-serif fw-bold mb-2">Unavailable</h4>
            <p className="mb-0">{error}</p>
          </div>
        ) : bookings.length === 0 ? (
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
                    <span className="text-muted fs-8 font-heading fw-bold">ID: {b.bookingId || b.id}</span>
                  </div>
                  <div className="d-flex align-items-center gap-2">
                    <span className={`badge fs-8 px-2 py-1 rounded ${
                      b.status === 'Cancelled'
                        ? 'bg-danger-light text-danger'
                        : b.status === 'In Progress'
                        ? 'bg-warning-light text-warning'
                        : b.status === 'Completed'
                        ? 'bg-info-light text-info'
                        : 'bg-success-light text-success'
                    }`}>
                      {b.status || 'Confirmed'}
                    </span>
                    {b.status !== 'Cancelled' && (
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-warning fs-8 py-1 px-2 border-0"
                        onClick={() => handleCancelBooking(b.id)}
                        title="Cancel Consultation Appointment"
                      >
                        Cancel Consultation
                      </button>
                    )}
                    <button
                      type="button"
                      className="btn btn-sm btn-outline-danger fs-8 py-1 px-2 border-0"
                      onClick={() => handleDeleteBooking(b.id)}
                      title="Delete Booking Record"
                    >
                      Delete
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
                    <span className="text-accent fw-bold fs-7 d-block">{b.preferredDate || b.date}</span>
                    <span className="text-muted fs-8 d-block">{b.preferredTime || b.time}</span>
                  </div>

                  <div className="col-md-6">
                    <span className="d-block text-muted fs-8 text-uppercase fw-semibold mb-1">Design Space & Specs</span>
                    <span className="text-main fw-semibold fs-7 d-block">{b.design || b.designCategory}</span>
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

                  <div className="col-md-6">
                    <span className="d-block text-muted fs-8 text-uppercase fw-semibold mb-1">Customer Details</span>
                    <span className="text-main fw-bold fs-7 d-block">{b.customerName || b.fullName}</span>
                    <span className="text-muted fs-8 d-block">{b.email} | {b.phone}</span>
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
