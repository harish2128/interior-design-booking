import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getCompany, getReviewsByCompany, addReview, updateReview, deleteReview } from '../../services/api';
import './CompanyProfile.css';

function CompanyProfile() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [company, setCompany] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [prevId, setPrevId] = useState(id);

  const [reviews, setReviews] = useState([]);
  const [reviewsLoading, setReviewsLoading] = useState(true);
  const [reviewsError, setReviewsError] = useState(null);

  // Form states for new review
  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState('');
  const [submitError, setSubmitError] = useState('');

  // Editing review states
  const [editingId, setEditingId] = useState(null);
  const [editRating, setEditRating] = useState(5);
  const [editComment, setEditComment] = useState('');
  const [editError, setEditError] = useState('');

  // Auth state
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const raw = localStorage.getItem('interiorspace_current_user');
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });

  if (id !== prevId) {
    setPrevId(id);
    setLoading(true);
    setError(null);
    setCompany(null);
    setReviews([]);
    setReviewsLoading(true);
    setReviewsError(null);
    setEditingId(null);
  }

  useEffect(() => {
    let isMounted = true;
    getCompany(id)
      .then((data) => {
        if (isMounted) {
          setCompany(data);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (isMounted) {
          setError(err.message || 'Failed to load studio details.');
          setLoading(false);
        }
      });
    return () => {
      isMounted = false;
    };
  }, [id]);

  useEffect(() => {
    let isMounted = true;
    setReviewsLoading(true);
    setReviewsError(null);

    getReviewsByCompany(id)
      .then((data) => {
        if (isMounted) {
          setReviews(data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
          setReviewsLoading(false);
        }
      })
      .catch((err) => {
        if (isMounted) {
          setReviewsError('Unable to load reviews.');
          setReviewsLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [id]);

  const handleSubmitReview = (e) => {
    e.preventDefault();
    setSubmitError('');

    if (!currentUser) {
      setSubmitError('Please sign in to write a review.');
      return;
    }

    if (!newComment.trim()) {
      setSubmitError('Review comment cannot be empty.');
      return;
    }

    if (newRating < 1 || newRating > 5) {
      setSubmitError('Rating must be between 1 and 5.');
      return;
    }

    const reviewData = {
      userId: currentUser.id,
      userName: currentUser.fullName || currentUser.name || 'Anonymous User',
      companyId: id,
      companyName: name,
      rating: Number(newRating),
      comment: newComment.trim(),
      createdAt: new Date().toISOString()
    };

    addReview(reviewData)
      .then((savedReview) => {
        setReviews((prev) => [savedReview, ...prev]);
        setNewRating(5);
        setNewComment('');
      })
      .catch((err) => {
        console.error('Error submitting review:', err);
        setSubmitError('Something went wrong. Please try again.');
      });
  };

  const handleDeleteReview = (reviewId) => {
    if (window.confirm('Are you sure you want to delete this review?')) {
      deleteReview(reviewId)
        .then(() => {
          setReviews((prev) => prev.filter((r) => r.id !== reviewId));
        })
        .catch((err) => {
          console.error('Error deleting review:', err);
          alert('Something went wrong. Please try again.');
        });
    }
  };

  const handleStartEdit = (review) => {
    setEditingId(review.id);
    setEditRating(review.rating);
    setEditComment(review.comment);
    setEditError('');
  };

  const handleSaveEdit = (reviewId) => {
    setEditError('');

    if (!editComment.trim()) {
      setEditError('Review comment cannot be empty.');
      return;
    }

    if (editRating < 1 || editRating > 5) {
      setEditError('Rating must be between 1 and 5.');
      return;
    }

    updateReview(reviewId, { rating: Number(editRating), comment: editComment.trim() })
      .then((updatedReview) => {
        setReviews((prev) =>
          prev.map((r) => (r.id === reviewId ? { ...r, ...updatedReview } : r))
        );
        setEditingId(null);
      })
      .catch((err) => {
        console.error('Error updating review:', err);
        setEditError('Something went wrong. Please try again.');
      });
  };

  if (loading) {
    return (
      <div className="bg-warm d-flex align-items-center justify-content-center py-5" style={{ minHeight: '60vh' }}>
        <div className="text-center container py-5" style={{ maxWidth: '540px' }}>
          <div className="spinner-border text-accent mb-3" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="text-muted">Loading studio profile...</p>
        </div>
      </div>
    );
  }

  if (error || !company) {
    return (
      <div className="bg-warm d-flex align-items-center justify-content-center py-5" style={{ minHeight: '60vh' }}>
        <div className="text-center container py-5" style={{ maxWidth: '540px' }}>
          <span className="text-uppercase text-accent letter-spacing-widest fs-7 fw-semibold d-block mb-3">
            Studio Profile
          </span>
          <h1 className="h2 text-serif fw-bold text-main mb-3">Studio Not Found</h1>
          <p className="text-muted mb-4 lead" style={{ fontSize: '1rem' }}>
            {error || 'The design studio you are looking for does not exist or has been removed.'}
          </p>
          <Link to="/companies" className="btn btn-luxury">
            Browse All Studios
          </Link>
        </div>
      </div>
    );
  }

  const {
    name,
    tagline,
    city,
    founded,
    rating,
    reviewsCount,
    completedProjects,
    startingPrice,
    priceTier,
    specialty,
    styles,
    coverImage,
    verified,
    awards,
    leadDesigner,
    turnaround,
    features,
    description
  } = company;

  return (
    <div className="company-profile-page">
      {/* Breadcrumb Bar */}
      <div className="profile-breadcrumb-bar bg-warm py-3 border-bottom">
        <div className="container d-flex align-items-center justify-content-between flex-wrap gap-2">
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb mb-0 fs-7">
              <li className="breadcrumb-item"><Link to="/" className="text-muted">Home</Link></li>
              <li className="breadcrumb-item"><Link to="/companies" className="text-muted">Studios</Link></li>
              <li className="breadcrumb-item active text-main fw-medium" aria-current="page">{name}</li>
            </ol>
          </nav>
          <button
            type="button"
            className="btn-back-link d-inline-flex align-items-center fs-7 text-main fw-semibold border-0 bg-transparent"
            onClick={() => navigate(-1)}
          >
            <svg className="me-2" width="15" height="15" viewBox="0 0 24 24" fill="none">
              <path d="M19 12H5M5 12L12 19M5 12L12 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Back
          </button>
        </div>
      </div>

      {/* Main Content */}
      <section className="section-padding bg-white pt-4 pt-lg-5">
        <div className="container">
          <div className="row g-5">
            {/* Left Column: Image and Badges */}
            <div className="col-lg-6">
              <div className="profile-image-wrap rounded overflow-hidden position-relative border shadow-sm">
                <img
                  src={coverImage}
                  alt={`${name} design preview`}
                  className="img-fluid w-100 profile-main-img"
                />
                {verified && (
                  <span className="profile-verified-badge position-absolute top-0 end-0 m-3 m-md-4">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" className="me-1">
                      <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    Verified Studio
                  </span>
                )}
              </div>

              {/* Specs Cards */}
              <div className="row g-3 mt-3">
                <div className="col-4">
                  <div className="spec-card p-3 rounded text-center">
                    <span className="spec-label text-uppercase text-muted fs-8 d-block mb-1">Founded</span>
                    <span className="spec-value text-main fw-bold font-heading">{founded}</span>
                  </div>
                </div>
                <div className="col-4">
                  <div className="spec-card p-3 rounded text-center">
                    <span className="spec-label text-uppercase text-muted fs-8 d-block mb-1">Completed</span>
                    <span className="spec-value text-main fw-bold font-heading">{completedProjects}+</span>
                  </div>
                </div>
                <div className="col-4">
                  <div className="spec-card p-3 rounded text-center">
                    <span className="spec-label text-uppercase text-muted fs-8 d-block mb-1">Timeline</span>
                    <span className="spec-value text-main fw-bold font-heading" style={{ fontSize: '0.85rem' }}>{turnaround}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Narrative and Services */}
            <div className="col-lg-6 d-flex flex-column">
              <div className="profile-header mb-4">
                <div className="d-flex align-items-center justify-content-between mb-2">
                  <span className="text-uppercase text-accent letter-spacing-widest fs-7 fw-semibold">
                    {specialty}
                  </span>
                  <div className="profile-rating d-flex align-items-center">
                    <span className="text-accent me-1">&#9733;</span>
                    <span className="fw-bold text-main">{rating.toFixed(1)}</span>
                    <span className="text-muted ms-1 fs-7">({reviewsCount} reviews)</span>
                  </div>
                </div>
                <h1 className="display-6 text-serif fw-bold text-main mb-3">{name}</h1>
                <p className="text-muted lead fs-6 mb-4">{tagline}</p>
                <div className="w-15 bg-accent mb-4" style={{ height: '2px', width: '50px' }} />
                <p className="text-muted mb-4" style={{ fontSize: '0.98rem', lineHeight: '1.75' }}>
                  {description}
                </p>
              </div>

              {/* Details and Features */}
              <div className="profile-section mb-4">
                <h3 className="h6 text-uppercase letter-spacing-widest text-main fw-bold mb-3 border-bottom pb-2">
                  Features & Services
                </h3>
                <ul className="list-unstyled features-list mb-0">
                  {features.map((feature, idx) => (
                    <li key={idx} className="feature-item d-flex align-items-start mb-2">
                      <span className="feature-bullet text-accent me-2 mt-1">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                          <circle cx="12" cy="12" r="9" fill="currentColor" fillOpacity="0.2"/>
                          <circle cx="12" cy="12" r="4" fill="currentColor"/>
                        </svg>
                      </span>
                      <span className="text-main fs-7">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Styles */}
              <div className="profile-section mb-4">
                <h3 className="h6 text-uppercase letter-spacing-widest text-main fw-bold mb-3 border-bottom pb-2">
                  Signature Styles
                </h3>
                <div className="d-flex flex-wrap gap-2">
                  {styles.map((s) => (
                    <span key={s} className="material-pill fs-7">
                      <span className="mat-dot" style={{ background: 'var(--color-accent)' }}></span>
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              {/* Awards */}
              {awards && awards.length > 0 && (
                <div className="profile-section mb-4">
                  <h3 className="h6 text-uppercase letter-spacing-widest text-main fw-bold mb-3 border-bottom pb-2">
                    Awards & Honors
                  </h3>
                  <ul className="list-unstyled mb-0">
                    {awards.map((award, idx) => (
                      <li key={idx} className="fs-7 text-muted mb-1">
                        🏆 {award}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Pricing & Lead Designer */}
              <div className="d-flex align-items-center justify-content-between p-3 bg-warm rounded border mb-4">
                <div>
                  <span className="d-block text-muted fs-8 text-uppercase fw-semibold">Consultation Cost</span>
                  <span className="pricing-value fs-5 fw-bold text-main">{startingPrice}</span>
                  <span className="text-muted fs-8 ms-1">({priceTier})</span>
                </div>
                <div className="text-end">
                  <span className="d-block text-muted fs-8 text-uppercase fw-semibold">Lead Designer</span>
                  <span className="lead-designer-name fw-bold text-main">{leadDesigner}</span>
                  <span className="d-block text-muted fs-8">{city}</span>
                </div>
              </div>

              {/* Book Action */}
              <div className="profile-actions mt-auto pt-4 border-top">
                <Link
                  to={`/contact?companyId=${id}`}
                  className="btn btn-luxury w-100 py-3 fs-6 d-flex align-items-center justify-content-center shadow-sm"
                >
                  BOOK CONSULTATION WITH THIS STUDIO
                  <svg className="ms-2" width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="reviews-section bg-warm py-5 border-top">
        <div className="container" style={{ maxWidth: '960px' }}>
          <h2 className="h4 text-serif text-main fw-bold mb-4">Client Reviews</h2>
          
          <div className="row g-4">
            {/* Reviews List */}
            <div className="col-md-7">
              {reviewsLoading ? (
                <div className="text-center py-4 bg-white p-4 rounded border shadow-subtle">
                  <div className="spinner-border text-accent mb-2" role="status">
                    <span className="visually-hidden">Loading...</span>
                  </div>
                  <p className="text-muted mb-0">Loading reviews...</p>
                </div>
              ) : reviewsError ? (
                <div className="alert alert-danger text-center mb-0" role="alert">
                  {reviewsError}
                </div>
              ) : reviews.length === 0 ? (
                <div className="text-center py-4 bg-white p-4 rounded border shadow-subtle text-muted">
                  <span className="fs-3 d-block mb-2">💬</span>
                  <p className="mb-0">No reviews yet. Be the first to review this studio!</p>
                </div>
              ) : (
                <div className="d-flex flex-column gap-3">
                  {reviews.map((r) => {
                    const isOwnReview = currentUser && String(currentUser.id) === String(r.userId);
                    const isEditing = editingId === r.id;

                    return (
                      <div key={r.id} className="card-luxury bg-white p-4 border shadow-subtle">
                        <div className="d-flex justify-content-between align-items-center mb-2 flex-wrap gap-2">
                          <div>
                            <h4 className="h6 text-serif text-main fw-bold mb-0">{r.userName}</h4>
                            <span className="text-muted fs-8">
                              {new Date(r.createdAt).toLocaleDateString(undefined, {
                                year: 'numeric',
                                month: 'short',
                                day: 'numeric',
                              })}
                            </span>
                          </div>
                          <div className="text-accent fs-7">
                            {'★'.repeat(r.rating) + '☆'.repeat(5 - r.rating)}
                          </div>
                        </div>

                        {isEditing ? (
                          <div className="edit-review-form mt-2 pt-2 border-top">
                            {editError && <div className="alert alert-danger fs-8 py-1 mb-2">{editError}</div>}
                            <div className="mb-2">
                              <label className="form-label text-muted fs-8 text-uppercase fw-bold mb-1">Rating</label>
                              <select
                                className="form-select form-select-sm"
                                value={editRating}
                                onChange={(e) => setEditRating(Number(e.target.value))}
                              >
                                {[5, 4, 3, 2, 1].map((val) => (
                                  <option key={val} value={val}>
                                    {val} Star{val > 1 ? 's' : ''}
                                  </option>
                                ))}
                              </select>
                            </div>
                            <div className="mb-2">
                              <label className="form-label text-muted fs-8 text-uppercase fw-bold mb-1">Comment</label>
                              <textarea
                                className="form-control form-control-sm"
                                rows="3"
                                value={editComment}
                                onChange={(e) => setEditComment(e.target.value)}
                              />
                            </div>
                            <div className="d-flex gap-2">
                              <button
                                type="button"
                                className="btn btn-sm btn-luxury py-1 px-3 fs-8"
                                onClick={() => handleSaveEdit(r.id)}
                              >
                                Save
                              </button>
                              <button
                                type="button"
                                className="btn btn-sm btn-luxury-outline py-1 px-3 fs-8"
                                onClick={() => setEditingId(null)}
                              >
                                Cancel
                              </button>
                            </div>
                          </div>
                        ) : (
                          <>
                            <p className="text-muted fs-7 mb-0 mt-2" style={{ whiteSpace: 'pre-wrap' }}>
                              {r.comment}
                            </p>

                            {isOwnReview && (
                              <div className="d-flex justify-content-end gap-2 mt-3 pt-2 border-top">
                                <button
                                  type="button"
                                  className="btn btn-sm btn-outline-warning border-0 fs-8 py-0 px-2"
                                  onClick={() => handleStartEdit(r)}
                                >
                                  Edit
                                </button>
                                <button
                                  type="button"
                                  className="btn btn-sm btn-outline-danger border-0 fs-8 py-0 px-2"
                                  onClick={() => handleDeleteReview(r.id)}
                                >
                                  Delete
                                </button>
                              </div>
                            )}
                          </>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Write a Review Block */}
            <div className="col-md-5">
              <div className="card-luxury bg-white p-4 border shadow-subtle sticky-top" style={{ top: '90px', zIndex: 1 }}>
                <h3 className="h6 text-uppercase letter-spacing-widest text-main fw-bold mb-3 border-bottom pb-2">
                  Write a Review
                </h3>

                {currentUser ? (
                  <form onSubmit={handleSubmitReview}>
                    {submitError && <div className="alert alert-danger fs-8 py-1 mb-3">{submitError}</div>}
                    
                    <div className="mb-3">
                      <label className="form-label text-muted fs-8 text-uppercase fw-bold">Rating *</label>
                      <select
                        className="form-select"
                        value={newRating}
                        onChange={(e) => setNewRating(Number(e.target.value))}
                      >
                        {[5, 4, 3, 2, 1].map((val) => (
                          <option key={val} value={val}>
                            {val} Star{val > 1 ? 's' : ''}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="mb-3">
                      <label className="form-label text-muted fs-8 text-uppercase fw-bold">Comment *</label>
                      <textarea
                        className="form-control"
                        rows="4"
                        placeholder="Share your experience working with this design studio..."
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                      />
                    </div>

                    <button type="submit" className="btn btn-luxury w-100 py-2 fs-7 font-heading">
                      Submit Review
                    </button>
                  </form>
                ) : (
                  <div className="text-center py-3">
                    <p className="text-muted fs-7 mb-3">Please sign in to write a review.</p>
                    <Link to="/login" className="btn btn-luxury w-100 py-2 fs-7 font-heading">
                      Sign In
                    </Link>
                  </div>
                )}
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}

export default CompanyProfile;
