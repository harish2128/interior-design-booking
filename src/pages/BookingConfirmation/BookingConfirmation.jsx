import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { getBooking } from '../../services/api';
import './BookingConfirmation.css';

function BookingConfirmation() {
  const [searchParams] = useSearchParams();
  const bookingId = searchParams.get('id');

  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!bookingId) {
      setLoading(false);
      return;
    }
    let isMounted = true;
    getBooking(bookingId)
      .then((data) => {
        if (isMounted) {
          setBooking(data);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (isMounted) {
          setError(err.message || 'Failed to load booking details.');
          setLoading(false);
        }
      });
    return () => {
      isMounted = false;
    };
  }, [bookingId]);

  if (loading) {
    return (
      <div className="bg-warm d-flex align-items-center justify-content-center py-5" style={{ minHeight: '65vh' }}>
        <div className="text-center container py-5" style={{ maxWidth: '540px' }}>
          <div className="spinner-border text-accent mb-3" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="text-muted">Loading confirmation details...</p>
        </div>
      </div>
    );
  }

  if (error || !booking) {
    return (
      <div className="bg-warm d-flex align-items-center justify-content-center py-5" style={{ minHeight: '65vh' }}>
        <div className="text-center container py-5" style={{ maxWidth: '540px' }}>
          <span className="text-uppercase text-accent letter-spacing-widest fs-7 fw-semibold d-block mb-3">
            Confirmation Status
          </span>
          <h1 className="h2 text-serif fw-bold text-main mb-3">No Booking Found</h1>
          <p className="text-muted mb-4 lead" style={{ fontSize: '1rem' }}>
            {error || 'We could not retrieve any active booking details.'}
          </p>
          <Link to="/" className="btn btn-luxury">
            Go to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="booking-confirmation-page bg-warm py-5">
      <div className="container" style={{ maxWidth: '640px' }}>
        <div className="card-luxury p-5 text-center bg-white shadow-medium">
          {/* Animated Success Check */}
          <div className="success-checkmark-wrap mb-4">
            <div className="checkmark-circle">
              <svg width="42" height="42" viewBox="0 0 24 24" fill="none">
                <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>

          <span className="text-uppercase text-accent letter-spacing-widest fs-7 fw-bold d-block mb-1">
            Status: {booking.status || 'Confirmed'}
          </span>
          <h1 className="h3 text-serif text-main fw-bold mb-4">Consultation Booked Successfully</h1>

          {/* Booking Summary Box */}
          <div className="booking-id-tag font-heading fw-bold py-2 px-4 rounded mb-4 d-inline-block">
            Booking ID: {booking.bookingId || booking.id}
          </div>

          <div className="booking-details-box text-start p-4 rounded border bg-warm mb-5">
            <h2 className="h6 text-uppercase letter-spacing-widest text-main fw-bold mb-3 border-bottom pb-2">
              Appointment Summary
            </h2>
            <div className="row g-3 fs-7">
              <div className="col-sm-4 text-muted fw-semibold">DESIGN STUDIO:</div>
              <div className="col-sm-8 text-main fw-bold">{booking.companyName}</div>

              <div className="col-sm-4 text-muted fw-semibold">SPACE CATEGORY:</div>
              <div className="col-sm-8 text-main">{booking.design || booking.designCategory}</div>

              <div className="col-sm-4 text-muted fw-semibold">MATERIALS:</div>
              <div className="col-sm-8 text-main">
                {booking.materials && booking.materials.length > 0
                  ? booking.materials.join(', ')
                  : 'None selected'}
              </div>

              <div className="col-sm-4 text-muted fw-semibold">SCHEDULE:</div>
              <div className="col-sm-8 text-accent fw-bold">
                {booking.preferredDate || booking.date} &bull; {booking.preferredTime || booking.time}
              </div>

              <div className="col-sm-4 text-muted fw-semibold">CUSTOMER NAME:</div>
              <div className="col-sm-8 text-main">{booking.customerName || booking.fullName}</div>
            </div>
          </div>

          {/* Actions */}
          <div className="d-flex flex-column flex-sm-row justify-content-center gap-3">
            <Link to="/my-bookings" className="btn btn-luxury px-4 py-3 flex-grow-1 font-heading fs-7">
              VIEW MY BOOKING
            </Link>
            <Link to="/" className="btn btn-luxury-outline px-4 py-3 flex-grow-1 font-heading fs-7">
              BACK TO HOME
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BookingConfirmation;
