import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { designsData } from '../../data/designs';
import DesignCard from '../../components/DesignCard/DesignCard';
import './Profile.css';

function Profile() {
  const navigate = useNavigate();

  // Active Tab: 'profile', 'bookings', 'wishlist'
  const [activeTab, setActiveTab] = useState('profile');
  
  // User state
  const [currentUser, setCurrentUser] = useState(null);
  
  // Editing state
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({ fullName: '', phone: '' });
  const [editError, setEditError] = useState('');

  // Bookings list state
  const [bookings, setBookings] = useState([]);
  const [selectedBooking, setSelectedBooking] = useState(null); // Modal details

  // Wishlist state
  const [savedDesigns, setSavedDesigns] = useState([]);

  useEffect(() => {
    // 12. PROTECTED PROFILE check
    const userRaw = localStorage.getItem('interiorspace_current_user');
    if (!userRaw) {
      navigate('/login');
      return;
    }

    const user = JSON.parse(userRaw);
    setCurrentUser(user);
    setEditForm({ fullName: user.fullName || '', phone: user.phone || '' });

    // Load bookings
    loadUserBookings(user);

    // Load wishlist
    loadUserWishlist();
  }, [navigate]);

  const loadUserBookings = (user) => {
    try {
      const rawBookings = localStorage.getItem('interiorspace_bookings');
      if (rawBookings) {
        const parsed = JSON.parse(rawBookings);
        // Show bookings matching email or phone
        const filtered = parsed.filter(
          (b) =>
            (b.email && b.email.toLowerCase() === user.email.toLowerCase()) ||
            (b.phone && b.phone.replace(/[\s-()]/g, '') === user.phone.replace(/[\s-()]/g, ''))
        );
        setBookings(filtered);
      }
    } catch (e) {
      console.error('Error loading bookings:', e);
    }
  };

  const loadUserWishlist = () => {
    try {
      const rawWishlist = localStorage.getItem('interiorspace_wishlist');
      if (rawWishlist) {
        const ids = JSON.parse(rawWishlist).map(Number);
        const matched = designsData.filter((d) => ids.includes(Number(d.id)));
        setSavedDesigns(matched);
      }
    } catch (e) {
      console.error('Error loading wishlist:', e);
    }
  };

  const getMonogram = (name) => {
    if (!name) return 'U';
    const parts = name.split(' ');
    return parts.length >= 2
      ? (parts[0].charAt(0) + parts[1].charAt(0)).toUpperCase()
      : name.substring(0, 2).toUpperCase();
  };

  // Editing profile details
  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditForm((prev) => ({ ...prev, [name]: value }));
    setEditError('');
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();

    if (!editForm.fullName.trim()) {
      setEditError('Full Name is required.');
      return;
    }
    const cleanPhone = editForm.phone.replace(/[\s-()]/g, '');
    if (!editForm.phone.trim()) {
      setEditError('Phone number is required.');
      return;
    } else if (!/^\d{10}$/.test(cleanPhone)) {
      setEditError('Please enter a valid 10-digit phone number.');
      return;
    }

    try {
      // Load and update registered records
      const usersRaw = localStorage.getItem('interiorspace_users');
      const users = usersRaw ? JSON.parse(usersRaw) : [];
      const updatedUsers = users.map((u) => {
        if (u.email.toLowerCase() === currentUser.email.toLowerCase()) {
          return { ...u, fullName: editForm.fullName.trim(), phone: editForm.phone.trim() };
        }
        return u;
      });

      // Update current user
      const updatedCurrentUser = {
        ...currentUser,
        fullName: editForm.fullName.trim(),
        phone: editForm.phone.trim(),
      };

      localStorage.setItem('interiorspace_users', JSON.stringify(updatedUsers));
      localStorage.setItem('interiorspace_current_user', JSON.stringify(updatedCurrentUser));
      setCurrentUser(updatedCurrentUser);
      setIsEditing(false);

      // Trigger auth change to refresh names in navbar
      window.dispatchEvent(new Event('auth_change'));
    } catch (err) {
      console.error('Error saving profile editing:', err);
      setEditError('Failed to save profile changes.');
    }
  };

  const handleCancelEdit = () => {
    setEditForm({ fullName: currentUser.fullName || '', phone: currentUser.phone || '' });
    setIsEditing(false);
    setEditError('');
  };

  if (!currentUser) return null;

  return (
    <div className="profile-dashboard-page bg-warm py-5">
      <div className="container" style={{ maxWidth: '960px' }}>
        
        {/* Profile Header Hero */}
        <div className="card-luxury p-4 p-md-5 bg-white mb-4 shadow-subtle border">
          <div className="row align-items-center g-4">
            <div className="col-auto">
              <div className="profile-hero-avatar">
                {getMonogram(currentUser.fullName)}
              </div>
            </div>
            <div className="col">
              <span className="text-uppercase text-accent letter-spacing-widest fs-8 fw-bold mb-1 d-block">
                Client Dashboard
              </span>
              <h1 className="h3 text-serif text-main fw-bold mb-1">{currentUser.fullName}</h1>
              <p className="text-muted fs-7 mb-0">{currentUser.email} &bull; Active Member</p>
            </div>
          </div>

          {/* Navigation tabs */}
          <div className="profile-tabs-nav d-flex border-top mt-4 pt-3 gap-3">
            {[
              { id: 'profile', label: 'My Profile', icon: '👤' },
              { id: 'bookings', label: `My Bookings (${bookings.length})`, icon: '📅' },
              { id: 'wishlist', label: `Saved Designs (${savedDesigns.length})`, icon: '❤️' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                className={`profile-tab-btn ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                <span className="me-2">{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tab content areas */}
        <div className="tab-content">
          
          {/* TAB 1: MY PROFILE */}
          {activeTab === 'profile' && (
            <div className="card-luxury p-4 p-md-5 bg-white shadow-subtle border booking-step-fade">
              <div className="d-flex justify-content-between align-items-center mb-4 border-bottom pb-2">
                <h2 className="h4 text-serif text-main fw-bold mb-0">Personal Profile</h2>
                {!isEditing && (
                  <button
                    type="button"
                    className="btn btn-luxury-outline py-1 px-3 fs-7"
                    onClick={() => setIsEditing(true)}
                  >
                    Edit Profile
                  </button>
                )}
              </div>

              {editError && (
                <div className="alert alert-danger fs-7 py-2" role="alert">
                  {editError}
                </div>
              )}

              {isEditing ? (
                <form onSubmit={handleSaveProfile} className="profile-edit-form">
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label text-muted fs-8 text-uppercase fw-bold">Full Name *</label>
                      <input
                        type="text"
                        name="fullName"
                        className="form-control"
                        value={editForm.fullName}
                        onChange={handleEditChange}
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label text-muted fs-8 text-uppercase fw-bold">Phone Number *</label>
                      <input
                        type="tel"
                        name="phone"
                        className="form-control"
                        value={editForm.phone}
                        onChange={handleEditChange}
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label text-muted fs-8 text-uppercase fw-bold">Email Address (Read-Only)</label>
                      <input
                        type="text"
                        className="form-control bg-warm text-muted"
                        value={currentUser.email}
                        readOnly
                      />
                    </div>
                    <div className="col-12 mt-4 d-flex gap-2">
                      <button type="submit" className="btn btn-luxury py-2 px-4 fs-7">
                        Save Changes
                      </button>
                      <button
                        type="button"
                        className="btn btn-luxury-outline py-2 px-4 fs-7"
                        onClick={handleCancelEdit}
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                </form>
              ) : (
                <div className="row g-4 fs-7">
                  <div className="col-sm-6">
                    <span className="d-block text-muted fs-8 text-uppercase fw-semibold mb-1">Full Name</span>
                    <span className="text-main fw-bold">{currentUser.fullName}</span>
                  </div>
                  <div className="col-sm-6">
                    <span className="d-block text-muted fs-8 text-uppercase fw-semibold mb-1">Phone Number</span>
                    <span className="text-main fw-bold">{currentUser.phone}</span>
                  </div>
                  <div className="col-sm-6">
                    <span className="d-block text-muted fs-8 text-uppercase fw-semibold mb-1">Email Address</span>
                    <span className="text-main">{currentUser.email}</span>
                  </div>
                  <div className="col-sm-6">
                    <span className="d-block text-muted fs-8 text-uppercase fw-semibold mb-1">Account Status</span>
                    <span className="badge bg-success-light text-success fs-8 rounded py-1 px-2">Active Member</span>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: MY BOOKINGS */}
          {activeTab === 'bookings' && (
            <div className="booking-step-fade">
              {bookings.length === 0 ? (
                <div className="card-luxury p-5 text-center bg-white shadow-subtle border">
                  <span className="fs-1 d-block mb-3">📅</span>
                  <h2 className="h4 text-serif text-main fw-bold mb-2">No bookings yet</h2>
                  <p className="text-muted mb-4 lead" style={{ fontSize: '0.95rem' }}>
                    Start exploring interior design companies and book your first consultation.
                  </p>
                  <Link to="/contact" className="btn btn-luxury px-5 py-3 fs-7">
                    BOOK CONSULTATION
                  </Link>
                </div>
              ) : (
                <div className="d-flex flex-column gap-3">
                  {bookings.map((b) => (
                    <div key={b.id} className="card-luxury p-4 bg-white border shadow-subtle d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3">
                      <div>
                        <div className="d-flex align-items-center gap-2 mb-1">
                          <span className="text-muted fs-8 font-heading fw-bold">ID: {b.id}</span>
                          <span className="badge bg-success-light text-success fs-8 rounded py-1 px-2">Confirmed</span>
                        </div>
                        <h3 className="h6 text-serif text-main fw-bold mb-1">{b.companyName}</h3>
                        <p className="text-muted fs-8 mb-0">
                          {b.designCategory} &bull; {b.date} at {b.time} &bull; {b.budget}
                        </p>
                      </div>
                      <div>
                        <button
                          type="button"
                          className="btn btn-luxury-outline py-2 px-3 fs-7 font-heading"
                          onClick={() => setSelectedBooking(b)}
                        >
                          View Details
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 3: SAVED DESIGNS */}
          {activeTab === 'wishlist' && (
            <div className="booking-step-fade">
              {savedDesigns.length === 0 ? (
                <div className="card-luxury p-5 text-center bg-white shadow-subtle border">
                  <span className="fs-1 d-block mb-3">❤️</span>
                  <h2 className="h4 text-serif text-main fw-bold mb-2">Your Wishlist is Empty</h2>
                  <p className="text-muted mb-4 lead" style={{ fontSize: '0.95rem' }}>
                    Browse our design showcase gallery and save concepts you love.
                  </p>
                  <Link to="/designs" className="btn btn-luxury px-5 py-3 fs-7">
                    Browse Design Showcase
                  </Link>
                </div>
              ) : (
                <div className="row g-4">
                  {savedDesigns.map((design) => (
                    <div key={design.id} className="col-12 col-md-6 col-lg-4 d-flex">
                      <DesignCard design={design} />
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

        </div>

      </div>

      {/* BOOKING DETAILS MODAL */}
      {selectedBooking && (
        <div className="booking-modal-overlay d-flex align-items-center justify-content-center" onClick={() => setSelectedBooking(null)}>
          <div className="booking-modal-content card-luxury p-4 p-md-5 bg-white border shadow-medium position-relative" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="btn-close position-absolute top-0 end-0 m-4"
              onClick={() => setSelectedBooking(null)}
              aria-label="Close modal"
            />
            
            <div className="text-center mb-4">
              <span className="text-uppercase text-accent letter-spacing-widest fs-8 fw-bold d-block mb-1">
                Consultation Appointment
              </span>
              <h2 className="h4 text-serif text-main fw-bold">Booking Details</h2>
              <div className="booking-modal-id-tag font-heading fw-bold py-1 px-3 mt-2 rounded d-inline-block fs-8">
                ID: {selectedBooking.id}
              </div>
            </div>

            <div className="row g-3 fs-7 mb-4 border-top pt-3">
              <div className="col-sm-4 text-muted fw-semibold">DESIGN STUDIO:</div>
              <div className="col-sm-8 text-main fw-bold">{selectedBooking.companyName}</div>

              <div className="col-sm-4 text-muted fw-semibold">SPACE CATEGORY:</div>
              <div className="col-sm-8 text-main">{selectedBooking.designCategory}</div>

              <div className="col-sm-4 text-muted fw-semibold">PROPERTY TYPE:</div>
              <div className="col-sm-8 text-main">{selectedBooking.propertyType}</div>

              <div className="col-sm-4 text-muted fw-semibold">PROJECT TYPE:</div>
              <div className="col-sm-8 text-main">{selectedBooking.projectType}</div>

              <div className="col-sm-4 text-muted fw-semibold">MATERIALS:</div>
              <div className="col-sm-8 text-main">
                {selectedBooking.materials && selectedBooking.materials.length > 0
                  ? selectedBooking.materials.join(', ')
                  : 'None selected'}
              </div>

              <div className="col-sm-4 text-muted fw-semibold">ESTIMATED BUDGET:</div>
              <div className="col-sm-8 text-main">{selectedBooking.budget}</div>

              <div className="col-sm-4 text-muted fw-semibold">SCHEDULE:</div>
              <div className="col-sm-8 text-accent fw-bold">{selectedBooking.date} &bull; {selectedBooking.time}</div>

              <div className="col-sm-4 text-muted fw-semibold">CUSTOMER NAME:</div>
              <div className="col-sm-8 text-main">{selectedBooking.fullName}</div>

              <div className="col-sm-4 text-muted fw-semibold">EMAIL ADDRESS:</div>
              <div className="col-sm-8 text-main">{selectedBooking.email}</div>

              <div className="col-sm-4 text-muted fw-semibold">PHONE NUMBER:</div>
              <div className="col-sm-8 text-main">{selectedBooking.phone}</div>

              {selectedBooking.description && (
                <div className="col-12 mt-2">
                  <span className="d-block text-muted fw-semibold mb-1">PROJECT VISION:</span>
                  <p className="bg-warm p-2 rounded border fs-8 text-muted mb-0" style={{ whiteSpace: 'pre-wrap' }}>
                    {selectedBooking.description}
                  </p>
                </div>
              )}
            </div>

            <div className="text-center pt-2">
              <button
                type="button"
                className="btn btn-luxury py-2 px-5 fs-7"
                onClick={() => setSelectedBooking(null)}
              >
                Close Summary
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}

export default Profile;
