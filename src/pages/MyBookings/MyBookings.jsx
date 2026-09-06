import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getBookings, updateBooking, deleteBooking } from '../../services/api';
import portalHeroBg from '../../assets/steps_bg.jpg';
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
    if (window.confirm('Are you sure you want to delete this booking record? This action cannot be undone.')) {
      deleteBooking(bookingId)
        .then(() => {
          setBookings((prev) => prev.filter((b) => b.id !== bookingId));
        })
        .catch((err) => {
          alert('Failed to delete booking: ' + err.message);
        });
    }
  };

  const confirmedCount = bookings.filter((b) => b.status !== 'Cancelled').length;
  const cancelledCount = bookings.filter((b) => b.status === 'Cancelled').length;

  return (
    <div className="bookings-portal-page">
      {/* ─── 1. CLIENT PORTAL HERO WITH LUXURY INTERIOR BACKGROUND ────── */}
      <section className="portal-hero-section">
        <div className="portal-hero-bg-wrap">
          <img
            src={portalHeroBg}
            alt="Interior Client Portal Header"
            className="portal-hero-bg-img"
          />
          <div className="portal-hero-bg-overlay"></div>
        </div>

        <div className="container position-relative z-2">
          <div className="row justify-content-center">
            <div className="col-xl-9 col-lg-10">
              <div className="portal-hero-glass-card text-center">
                <span className="portal-eyebrow-pill mb-2">— CLIENT CONSULTATION DESK —</span>
                <h1 className="portal-hero-title text-serif text-white mb-2">
                  My Design <span className="text-accent-gold">Consultations</span>
                </h1>
                <p className="portal-hero-subtitle mx-auto mb-4">
                  Track appointment schedules, manage architectural briefs, and coordinate with verified Tamil Nadu studios.
                </p>
                <div className="d-flex justify-content-center gap-3 flex-wrap">
                  <Link to="/contact" className="btn btn-luxury-gold px-4 py-3 fs-7">
                    <span>+ BOOK NEW CONSULTATION</span>
                  </Link>
                  <Link to="/companies" className="btn btn-luxury-outline px-4 py-3 fs-7">
                    <span>VIEW ALL STUDIOS</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 2. CLIENT STATS SUMMARY STRIP ─────────────────────────────── */}
      <section className="portal-stats-section">
        <div className="container" style={{ maxWidth: '980px' }}>
          <div className="portal-stats-bar">
            <div className="portal-stat-pill">
              <span className="stat-pill-num">{bookings.length}</span>
              <span className="stat-pill-label">Total Appointments</span>
            </div>
            <div className="portal-stat-divider"></div>
            <div className="portal-stat-pill">
              <span className="stat-pill-num text-success-gold">{confirmedCount}</span>
              <span className="stat-pill-label">Active / Confirmed</span>
            </div>
            <div className="portal-stat-divider"></div>
            <div className="portal-stat-pill">
              <span className="stat-pill-num text-muted">{cancelledCount}</span>
              <span className="stat-pill-label">Cancelled Records</span>
            </div>
            <div className="portal-stat-divider"></div>
            <div className="portal-stat-pill">
              <span className="stat-pill-badge">✨ 100% Free</span>
              <span className="stat-pill-label">No Consultation Fees</span>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 3. BOOKINGS LIST OR EMPTY STATE ─────────────────────────── */}
      <section className="portal-list-section py-5">
        <div className="container" style={{ maxWidth: '980px' }}>
          {loading ? (
            <div className="portal-feedback-card text-center p-5">
              <div className="spinner-border text-accent mb-3" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
              <h3 className="h5 text-serif fw-bold text-main mb-1">Loading Your Consultations</h3>
              <p className="text-muted mb-0">Synchronizing with design studio records...</p>
            </div>
          ) : error ? (
            <div className="portal-feedback-card text-center p-5 border-danger-subtle">
              <span className="fs-1 d-block mb-3">⚠️</span>
              <h3 className="h4 text-serif fw-bold text-danger mb-2">Unable to Load Consultations</h3>
              <p className="text-muted mb-4">{error}</p>
              <button onClick={() => loadBookings(currentUser)} className="btn btn-luxury px-4 py-2">
                Retry Loading
              </button>
            </div>
          ) : bookings.length === 0 ? (
            <div className="portal-empty-card text-center p-5">
              <div className="empty-icon-wrap mb-4">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                  <line x1="16" y1="2" x2="16" y2="6"></line>
                  <line x1="8" y1="2" x2="8" y2="6"></line>
                  <line x1="3" y1="10" x2="21" y2="10"></line>
                </svg>
              </div>
              <h2 className="h3 text-serif text-main fw-bold mb-2">No Consultations Scheduled Yet</h2>
              <p className="text-muted mb-4 mx-auto" style={{ maxWidth: '520px', lineHeight: 1.6 }}>
                Ready to transform your home? Pick an architectural studio, select your favorite rooms, and schedule a complimentary design session today.
              </p>
              <div className="d-flex justify-content-center gap-3 flex-wrap">
                <Link to="/contact" className="btn btn-luxury px-5 py-3 fs-7 fw-bold">
                  Schedule Free Consultation &rarr;
                </Link>
                <Link to="/designs" className="btn btn-outline-secondary px-4 py-3 fs-7">
                  Explore Designs First
                </Link>
              </div>
            </div>
          ) : (
            <div className="d-flex flex-column gap-4">
              {bookings.map((b) => (
                <div key={b.id} className="booking-luxury-card">
                  {/* Card Header Strip */}
                  <div className="booking-card-top-bar">
                    <div className="d-flex align-items-center gap-3">
                      <div className="booking-studio-avatar">
                        🏛️
                      </div>
                      <div>
                        <div className="d-flex align-items-center gap-2">
                          <h2 className="booking-studio-title h5 text-serif fw-bold mb-0">
                            {b.companyName || 'InteriorSpace Studio'}
                          </h2>
                          <span className="badge-verified-tiny">✓ Verified</span>
                        </div>
                        <span className="booking-location-text">📍 {b.city || 'Tamil Nadu'}</span>
                      </div>
                    </div>

                    {/* Status Pill & Action Buttons */}
                    <div className="d-flex align-items-center gap-2 flex-wrap">
                      <span className={`booking-status-chip status-${(b.status || 'Confirmed').toLowerCase().replace(/\s+/g, '-')}`}>
                        ● {b.status || 'Confirmed'}
                      </span>

                      {b.status !== 'Cancelled' && (
                        <button
                          type="button"
                          className="btn-booking-cancel"
                          onClick={() => handleCancelBooking(b.id)}
                          title="Cancel Consultation Appointment"
                        >
                          Cancel
                        </button>
                      )}

                      <button
                        type="button"
                        className="btn-booking-delete"
                        onClick={() => handleDeleteBooking(b.id)}
                        title="Delete Booking Record"
                      >
                        ✕
                      </button>
                    </div>
                  </div>

                  {/* Card Body Grid */}
                  <div className="booking-card-body">
                    <div className="row g-4">
                      {/* Schedule Highlight Box */}
                      <div className="col-md-6 col-lg-3">
                        <div className="booking-info-box">
                          <span className="info-box-label">📅 Schedule</span>
                          <span className="info-box-val text-accent fw-bold">
                            {b.preferredDate || b.date || 'TBD'}
                          </span>
                          <span className="info-box-sub">
                            ⏰ {b.preferredTime || b.time || 'Flexible Time'}
                          </span>
                        </div>
                      </div>

                      {/* Space & Category */}
                      <div className="col-md-6 col-lg-3">
                        <div className="booking-info-box">
                          <span className="info-box-label">🏠 Space & Category</span>
                          <span className="info-box-val fw-bold">
                            {b.design || b.designCategory || 'Full Home Interior'}
                          </span>
                          <span className="info-box-sub">
                            {b.propertyType || 'Residential'} • {b.projectType || 'Turnkey'}
                          </span>
                        </div>
                      </div>

                      {/* Estimated Budget */}
                      <div className="col-md-6 col-lg-3">
                        <div className="booking-info-box">
                          <span className="info-box-label">💰 Planned Budget</span>
                          <span className="info-box-val text-accent-dark fw-bold">
                            {b.budget || 'Standard Range'}
                          </span>
                          <span className="info-box-sub">Itemized breakdown requested</span>
                        </div>
                      </div>

                      {/* Customer Contact */}
                      <div className="col-md-6 col-lg-3">
                        <div className="booking-info-box">
                          <span className="info-box-label">👤 Client Contact</span>
                          <span className="info-box-val text-truncate fw-bold">
                            {b.customerName || b.fullName || 'Client'}
                          </span>
                          <span className="info-box-sub text-truncate">
                            {b.phone || b.email}
                          </span>
                        </div>
                      </div>

                      {/* Configured Materials */}
                      <div className="col-12">
                        <div className="booking-materials-wrap">
                          <span className="info-box-label d-block mb-2">🪵 Specified Materials & Finishes:</span>
                          <div className="d-flex flex-wrap gap-2">
                            {b.materials && b.materials.length > 0 ? (
                              b.materials.map((m, idx) => (
                                <span key={idx} className="booking-material-chip">
                                  {m}
                                </span>
                              ))
                            ) : (
                              <span className="text-muted small">Standard studio palette (to be finalized during 1st meeting)</span>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Project Scope Description */}
                      {b.description && (
                        <div className="col-12">
                          <div className="booking-desc-wrap">
                            <span className="info-box-label d-block mb-1">📝 Project Brief:</span>
                            <p className="booking-desc-text mb-0">"{b.description}"</p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Card Bottom Assistance Bar */}
                  <div className="booking-card-footer">
                    <span className="booking-ref-tag">
                      Reference ID: <code>{b.bookingId || b.id}</code>
                    </span>
                    <div className="d-flex align-items-center gap-3">
                      <span className="consultation-guarantee">✨ Studio Concierge Assigned</span>
                      <Link to="/contact" className="btn-rebook-link">
                        Book Another Session &rarr;
                      </Link>
                    </div>
                  </div>

                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default MyBookings;
