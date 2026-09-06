import { useState, useEffect } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import { companiesList } from '../../data/companiesData';
import { createBooking } from '../../services/api';
import { designsData } from '../../data/designs';
import { woodMaterials, glassMaterials, paintMaterials, getMaterialById } from '../../data/materials';
import { useMaterialPreferences } from '../../hooks/useMaterialPreferences';
import bookingHeroBg from '../../assets/hero_interior.png';
import './BookConsultation.css';

const PROPERTY_TYPES = ['Apartment', 'Villa', 'Independent House', 'Office'];
const PROJECT_TYPES = ['Full Interior', 'Single Room', 'Renovation'];
const BUDGET_OPTIONS = ['Below ₹5 Lakhs', '₹5–10 Lakhs', '₹10–20 Lakhs', 'Above ₹20 Lakhs'];
const TIME_SLOTS = ['10:00 AM', '11:30 AM', '01:00 PM', '02:30 PM', '04:00 PM', '05:30 PM'];

function BookConsultation() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { preferences, selectMaterial, removeMaterial, isSelected } = useMaterialPreferences();

  // URL parameters for preselection
  const queryCompanyId = searchParams.get('companyId') || searchParams.get('company');
  const queryDesignId = searchParams.get('designId');
  const queryDesignCategory = searchParams.get('designCategory') || searchParams.get('design');

  // Load exactly the first 4 companies
  const activeCompanies = companiesList.slice(0, 4);

  // Determine initial state
  const getInitialCompany = () => {
    if (queryCompanyId) {
      const found = activeCompanies.find(c => c.id === queryCompanyId);
      if (found) return found.id;
    }
    return '';
  };

  const getInitialDesignCategory = () => {
    if (queryDesignCategory) {
      const match = ['Living Room', 'Bedroom', 'Kitchen', 'Bathroom'].find(
        cat => cat.toLowerCase() === queryDesignCategory.toLowerCase()
      );
      if (match) return match;
    }
    if (queryDesignId) {
      const design = designsData.find(d => d.id === Number(queryDesignId));
      if (design) {
        // Map to exact spelling
        const match = ['Living Room', 'Bedroom', 'Kitchen', 'Bathroom'].find(
          cat => cat.toLowerCase() === design.category.toLowerCase()
        );
        if (match) return match;
      }
    }
    return '';
  };

  // State definitions
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    companyId: getInitialCompany(),
    designCategory: getInitialDesignCategory(),
    propertyType: '',
    projectType: '',
    budget: '',
    city: '',
    description: '',
    date: '',
    time: '',
    fullName: '',
    email: '',
    phone: '',
  });

  // Client side validation errors
  const [errors, setErrors] = useState({});

  // Today's date in YYYY-MM-DD for min date attribute
  const todayStr = new Date().toISOString().split('T')[0];

  // Sync state if query parameters change (e.g. initial render) and prefill logged in user info
  useEffect(() => {
    const initComp = getInitialCompany();
    const initDesign = getInitialDesignCategory();
    
    let loggedInUser = null;
    try {
      const rawUser = localStorage.getItem('interiorspace_current_user');
      if (rawUser) {
        loggedInUser = JSON.parse(rawUser);
      }
    } catch (e) {
      console.error('Error prefilling user details on booking:', e);
    }

    setFormData(prev => ({
      ...prev,
      companyId: prev.companyId || initComp,
      designCategory: prev.designCategory || initDesign,
      fullName: prev.fullName || loggedInUser?.fullName || '',
      email: prev.email || loggedInUser?.email || '',
      phone: prev.phone || loggedInUser?.phone || '',
    }));
  }, [queryCompanyId, queryDesignId, queryDesignCategory]);

  const selectedCompany = activeCompanies.find(c => c.id === formData.companyId);

  // Form field change handler
  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  // Step-by-step validations
  const validateStep = (step) => {
    const newErrors = {};
    if (step === 1) {
      if (!formData.companyId) newErrors.companyId = 'Please select a design studio.';
    } else if (step === 2) {
      if (!formData.designCategory) newErrors.designCategory = 'Please select a design space.';
    } else if (step === 4) {
      if (!formData.propertyType) newErrors.propertyType = 'Property type is required.';
      if (!formData.projectType) newErrors.projectType = 'Project type is required.';
      if (!formData.budget) newErrors.budget = 'Budget range is required.';
      if (!formData.city.trim()) newErrors.city = 'City name is required.';
      if (!formData.description.trim()) newErrors.description = 'Project description is required.';
    } else if (step === 5) {
      if (!formData.date) {
        newErrors.date = 'Preferred consultation date is required.';
      } else if (formData.date < todayStr) {
        newErrors.date = 'Cannot select a past date.';
      }
      if (!formData.time) newErrors.time = 'Preferred consultation time slot is required.';
    } else if (step === 6) {
      if (!formData.fullName.trim()) newErrors.fullName = 'Full Name is required.';
      
      if (!formData.email.trim()) {
        newErrors.email = 'Email address is required.';
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
        newErrors.email = 'Please enter a valid email address.';
      }

      if (!formData.phone.trim()) {
        newErrors.phone = 'Phone number is required.';
      } else if (!/^\d{10}$/.test(formData.phone.replace(/[\s-()]/g, ''))) {
        newErrors.phone = 'Please enter a valid 10-digit phone number.';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => prev + 1);
      window.scrollTo(0, 0);
    }
  };

  const handleBack = () => {
    setCurrentStep(prev => prev - 1);
    window.scrollTo(0, 0);
  };

  // Final submission
  const handleConfirmBooking = () => {
    // Generate Booking ID: IS-2026-XXXX
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const bookingId = `IS-2026-${randomNum}`;

    // Get current material names for summary
    const selectedWood = preferences.wood.map(id => getMaterialById(id)?.name).filter(Boolean);
    const selectedGlass = preferences.glass.map(id => getMaterialById(id)?.name).filter(Boolean);
    const selectedPaint = preferences.paint.map(id => getMaterialById(id)?.name).filter(Boolean);
    const allSelectedMaterials = [...selectedWood, ...selectedGlass, ...selectedPaint];

    let loggedInUser = null;
    try {
      const rawUser = localStorage.getItem('interiorspace_current_user');
      if (rawUser) {
        loggedInUser = JSON.parse(rawUser);
      }
    } catch (e) {
      console.error('Error reading logged in user:', e);
    }

    const newBooking = {
      id: bookingId,
      bookingId: bookingId,
      userId: loggedInUser?.id || '',
      companyId: formData.companyId,
      companyName: selectedCompany?.name || 'Interior Design Studio',
      design: formData.designCategory,
      designCategory: formData.designCategory,
      materials: allSelectedMaterials,
      propertyType: formData.propertyType,
      projectType: formData.projectType,
      budget: formData.budget,
      city: formData.city,
      description: formData.description,
      preferredDate: formData.date,
      date: formData.date,
      preferredTime: formData.time,
      time: formData.time,
      customerName: formData.fullName,
      fullName: formData.fullName,
      email: formData.email,
      phone: formData.phone,
      status: 'Confirmed',
      createdAt: new Date().toISOString()
    };

    createBooking(newBooking)
      .then((createdBooking) => {
        const savedId = createdBooking.id;
        // Save to localStorage as a fallback only
        try {
          const existingRaw = localStorage.getItem('interiorspace_bookings');
          const existing = existingRaw ? JSON.parse(existingRaw) : [];
          const updated = [{ ...newBooking, id: savedId }, ...existing];
          localStorage.setItem('interiorspace_bookings', JSON.stringify(updated));
        } catch (e) {
          console.error('Error saving booking to localStorage:', e);
        }
        // Redirect to confirmation page
        navigate(`/booking-confirmation?id=${savedId}`);
      })
      .catch((err) => {
        console.error(err);
        alert('Something went wrong. Please try again.');
      });
  };

  // Helper: toggle inline material selections in step 3
  const handleToggleMaterial = (id, category) => {
    if (isSelected(id)) {
      removeMaterial(id, category);
    } else {
      selectMaterial(id, category);
    }
  };

  return (
    <div className="booking-page">
      {/* ── 1. Hero Header with Interior Background ──────────── */}
      <section className="booking-hero-section position-relative overflow-hidden border-bottom">
        <div className="booking-hero-bg-wrap">
          <img src={bookingHeroBg} alt="Interior Design Consultation" className="booking-hero-bg-img" />
          <div className="booking-hero-bg-overlay"></div>
        </div>

        <div className="container position-relative z-2">
          <div className="text-center py-5">
            <span className="booking-eyebrow-pill mb-2">— TAILORED ARCHITECTURAL SESSIONS —</span>
            <h1 className="booking-hero-title text-serif text-white mb-2">
              Book Your Design <span className="text-accent-gold">Consultation</span>
            </h1>
            <p className="booking-hero-subtitle mx-auto mb-0">
              Personalized 1-on-1 consultation with senior interior architects. Receive initial 3D concepts, material advice, and transparent budgets.
            </p>
          </div>
        </div>
      </section>

      <div className="container py-5" style={{ maxWidth: '960px' }}>
        
        {/* Progress Tracker Card */}
        <div className="booking-tracker-card p-4 mb-4 text-center">
          <span className="text-uppercase text-accent letter-spacing-widest fs-8 fw-bold d-block mb-1">
            Step {currentStep} of 7 — {['Studio Selection', 'Space Definition', 'Material Palette', 'Project Specs', 'Consultation Schedule', 'Client Details', 'Final Review'][currentStep - 1]}
          </span>
          
          <div className="step-progress-wrapper d-none d-md-flex justify-content-between position-relative mt-4 mb-2">
            <div className="step-progress-line" style={{ width: `${((currentStep - 1) / 6) * 100}%` }}></div>
            {['Studio', 'Space', 'Materials', 'Specs', 'Schedule', 'Contact', 'Review'].map((label, idx) => {
              const stepNum = idx + 1;
              const isActive = stepNum <= currentStep;
              const isCurrent = stepNum === currentStep;
              return (
                <div key={idx} className={`step-dot-container ${isActive ? 'active' : ''} ${isCurrent ? 'current' : ''}`}>
                  <div className="step-dot">{stepNum}</div>
                  <span className="step-label fs-8 text-muted mt-2">{label}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Form Body Card */}
        <div className="booking-form-luxury-card p-4 p-md-5 bg-white">
          
          {/* STEP 1: SELECT COMPANY */}
          {currentStep === 1 && (
            <div className="booking-step-fade">
              <h2 className="h4 text-serif text-main fw-bold mb-3 border-bottom pb-2">Select Design Studio</h2>
              <p className="text-muted fs-7 mb-4">Choose the luxury interior design studio for your project consultation.</p>
              
              {errors.companyId && <div className="alert alert-danger fs-7 py-2">{errors.companyId}</div>}
              
              <div className="row g-3">
                {activeCompanies.map(c => {
                  const isChosen = formData.companyId === c.id;
                  return (
                    <div key={c.id} className="col-12 col-md-6">
                      <div
                        className={`booking-selection-card ${isChosen ? 'selected' : ''}`}
                        onClick={() => handleChange('companyId', c.id)}
                      >
                        <div className="card-cover-wrap position-relative">
                          <img src={c.coverImage} alt={c.name} className="img-cover-sm" />
                          {c.verified && <span className="card-verified-badge">Verified</span>}
                        </div>
                        <div className="card-selection-content p-3">
                          <div className="d-flex justify-content-between align-items-center">
                            <h3 className="h6 text-serif text-main fw-bold mb-1">{c.name}</h3>
                            <span className="star-rating">★ {c.rating.toFixed(1)}</span>
                          </div>
                          <p className="text-muted fs-8 mb-2">{c.tagline}</p>
                          <div className="d-flex justify-content-between align-items-center border-top pt-2 mt-2">
                            <span className="text-muted fs-8">Timeline: {c.turnaround}</span>
                            <span className="pricing-tag fs-8 font-heading fw-bold">{c.startingPrice}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 2: SELECT DESIGN */}
          {currentStep === 2 && (
            <div className="booking-step-fade">
              <h2 className="h4 text-serif text-main fw-bold mb-3 border-bottom pb-2">Select Interior Design Space</h2>
              <p className="text-muted fs-7 mb-4">Select the primary room category or design space for your home layout.</p>
              
              {errors.designCategory && <div className="alert alert-danger fs-7 py-2">{errors.designCategory}</div>}
              
              <div className="row g-3">
                {[
                  { label: 'Living Room', icon: '🛋️', desc: 'Lounge areas, luxury entertainment zones, custom partitions' },
                  { label: 'Bedroom', icon: '🛏️', desc: 'Bespoke master suites, kids rooms, modular wardrobes' },
                  { label: 'Kitchen', icon: '🍳', desc: 'High-end modular kitchens, pull-out pantry, premium countertops' },
                  { label: 'Bathroom', icon: '🚿', desc: 'Master en-suite, luxury bathtubs, marble counters, fixtures' }
                ].map(cat => {
                  const isChosen = formData.designCategory === cat.label;
                  return (
                    <div key={cat.label} className="col-12 col-sm-6">
                      <div
                        className={`booking-design-space-card ${isChosen ? 'selected' : ''}`}
                        onClick={() => handleChange('designCategory', cat.label)}
                      >
                        <div className="icon-emoji">{cat.icon}</div>
                        <h3 className="h6 text-serif text-main fw-bold mb-1 mt-2">{cat.label}</h3>
                        <p className="text-muted fs-8 mb-0">{cat.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 3: MATERIALS PREFERENCE */}
          {currentStep === 3 && (
            <div className="booking-step-fade">
              <h2 className="h4 text-serif text-main fw-bold mb-3 border-bottom pb-2">Material Preferences</h2>
              <p className="text-muted fs-7 mb-4">
                Verify or select materials. Preferences prefilled from your dashboard will be used in your mockups.
              </p>

              <div className="mb-4">
                <h3 className="h6 text-uppercase letter-spacing-widest text-main fw-bold mb-3 fs-8">Wood Materials</h3>
                <div className="row g-2">
                  {woodMaterials.map(m => {
                    const active = isSelected(m.id);
                    return (
                      <div key={m.id} className="col-6 col-sm-4">
                        <button
                          type="button"
                          className={`btn-material-select w-100 text-start ${active ? 'active' : ''}`}
                          onClick={() => handleToggleMaterial(m.id, 'wood')}
                        >
                          <span className="indicator-bullet"></span>
                          <span className="fs-7 font-heading">{m.name}</span>
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="mb-4">
                <h3 className="h6 text-uppercase letter-spacing-widest text-main fw-bold mb-3 fs-8">Glass Materials</h3>
                <div className="row g-2">
                  {glassMaterials.map(m => {
                    const active = isSelected(m.id);
                    return (
                      <div key={m.id} className="col-6 col-sm-4">
                        <button
                          type="button"
                          className={`btn-material-select w-100 text-start ${active ? 'active' : ''}`}
                          onClick={() => handleToggleMaterial(m.id, 'glass')}
                        >
                          <span className="indicator-bullet"></span>
                          <span className="fs-7 font-heading">{m.name}</span>
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="mb-4">
                <h3 className="h6 text-uppercase letter-spacing-widest text-main fw-bold mb-3 fs-8">Paint & Finishes</h3>
                <div className="row g-2">
                  {paintMaterials.map(m => {
                    const active = isSelected(m.id);
                    return (
                      <div key={m.id} className="col-6 col-sm-4">
                        <button
                          type="button"
                          className={`btn-material-select w-100 text-start ${active ? 'active' : ''}`}
                          onClick={() => handleToggleMaterial(m.id, 'paint')}
                        >
                          <span className="indicator-bullet"></span>
                          <span className="fs-7 font-heading">{m.name}</span>
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* STEP 4: PROJECT DETAILS */}
          {currentStep === 4 && (
            <div className="booking-step-fade">
              <h2 className="h4 text-serif text-main fw-bold mb-3 border-bottom pb-2">Project Specifications</h2>
              <p className="text-muted fs-7 mb-4">Provide details about your property, scope, and estimated budget.</p>

              <div className="row g-3">
                <div className="col-md-6">
                  <label className="form-label text-muted fs-7 fw-bold text-uppercase">Property Type *</label>
                  <select
                    className={`form-select ${errors.propertyType ? 'is-invalid' : ''}`}
                    value={formData.propertyType}
                    onChange={e => handleChange('propertyType', e.target.value)}
                  >
                    <option value="">Select Property Type</option>
                    {PROPERTY_TYPES.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                  </select>
                  {errors.propertyType && <div className="invalid-feedback">{errors.propertyType}</div>}
                </div>

                <div className="col-md-6">
                  <label className="form-label text-muted fs-7 fw-bold text-uppercase">Project Type *</label>
                  <select
                    className={`form-select ${errors.projectType ? 'is-invalid' : ''}`}
                    value={formData.projectType}
                    onChange={e => handleChange('projectType', e.target.value)}
                  >
                    <option value="">Select Project Scope</option>
                    {PROJECT_TYPES.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                  </select>
                  {errors.projectType && <div className="invalid-feedback">{errors.projectType}</div>}
                </div>

                <div className="col-md-6">
                  <label className="form-label text-muted fs-7 fw-bold text-uppercase">Estimated Budget *</label>
                  <select
                    className={`form-select ${errors.budget ? 'is-invalid' : ''}`}
                    value={formData.budget}
                    onChange={e => handleChange('budget', e.target.value)}
                  >
                    <option value="">Select Budget Range</option>
                    {BUDGET_OPTIONS.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                  </select>
                  {errors.budget && <div className="invalid-feedback">{errors.budget}</div>}
                </div>

                <div className="col-md-6">
                  <label className="form-label text-muted fs-7 fw-bold text-uppercase">Project City *</label>
                  <input
                    type="text"
                    className={`form-control ${errors.city ? 'is-invalid' : ''}`}
                    placeholder="Enter city (e.g. Bangalore)"
                    value={formData.city}
                    onChange={e => handleChange('city', e.target.value)}
                  />
                  {errors.city && <div className="invalid-feedback">{errors.city}</div>}
                </div>

                <div className="col-12">
                  <label className="form-label text-muted fs-7 fw-bold text-uppercase">Project Description *</label>
                  <textarea
                    rows="4"
                    className={`form-control ${errors.description ? 'is-invalid' : ''}`}
                    placeholder="Describe your design vision, spatial constraints, and specific preferences..."
                    value={formData.description}
                    onChange={e => handleChange('description', e.target.value)}
                  />
                  {errors.description && <div className="invalid-feedback">{errors.description}</div>}
                </div>
              </div>
            </div>
          )}

          {/* STEP 5: SCHEDULE DATE & TIME */}
          {currentStep === 5 && (
            <div className="booking-step-fade">
              <h2 className="h4 text-serif text-main fw-bold mb-3 border-bottom pb-2">Schedule Consultation</h2>
              <p className="text-muted fs-7 mb-4">Select your preferred date and time slot for the designer to connect.</p>

              <div className="row g-4">
                <div className="col-md-6">
                  <label className="form-label text-muted fs-7 fw-bold text-uppercase">Preferred Date *</label>
                  <input
                    type="date"
                    min={todayStr}
                    className={`form-control ${errors.date ? 'is-invalid' : ''}`}
                    value={formData.date}
                    onChange={e => handleChange('date', e.target.value)}
                  />
                  {errors.date && <div className="invalid-feedback">{errors.date}</div>}
                </div>

                <div className="col-md-6">
                  <label className="form-label text-muted fs-7 fw-bold text-uppercase">Preferred Time Slot *</label>
                  <div className="row g-2">
                    {TIME_SLOTS.map(slot => {
                      const isChosen = formData.time === slot;
                      return (
                        <div key={slot} className="col-6">
                          <button
                            type="button"
                            className={`btn-time-slot w-100 py-2 fs-7 font-heading ${isChosen ? 'active' : ''}`}
                            onClick={() => handleChange('time', slot)}
                          >
                            {slot}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                  {errors.time && <div className="text-danger fs-8 mt-1">{errors.time}</div>}
                </div>
              </div>
            </div>
          )}

          {/* STEP 6: CUSTOMER DETAILS */}
          {currentStep === 6 && (
            <div className="booking-step-fade">
              <h2 className="h4 text-serif text-main fw-bold mb-3 border-bottom pb-2">Contact Information</h2>
              <p className="text-muted fs-7 mb-4">Provide your details so the design coordinator can share call logistics.</p>

              <div className="row g-3">
                <div className="col-12">
                  <label className="form-label text-muted fs-7 fw-bold text-uppercase">Full Name *</label>
                  <input
                    type="text"
                    className={`form-control ${errors.fullName ? 'is-invalid' : ''}`}
                    placeholder="Enter your full name"
                    value={formData.fullName}
                    onChange={e => handleChange('fullName', e.target.value)}
                  />
                  {errors.fullName && <div className="invalid-feedback">{errors.fullName}</div>}
                </div>

                <div className="col-md-6">
                  <label className="form-label text-muted fs-7 fw-bold text-uppercase">Email Address *</label>
                  <input
                    type="email"
                    className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                    placeholder="name@example.com"
                    value={formData.email}
                    onChange={e => handleChange('email', e.target.value)}
                  />
                  {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                </div>

                <div className="col-md-6">
                  <label className="form-label text-muted fs-7 fw-bold text-uppercase">Phone Number *</label>
                  <input
                    type="tel"
                    className={`form-control ${errors.phone ? 'is-invalid' : ''}`}
                    placeholder="10-digit mobile number"
                    value={formData.phone}
                    onChange={e => handleChange('phone', e.target.value)}
                  />
                  {errors.phone && <div className="invalid-feedback">{errors.phone}</div>}
                </div>
              </div>
            </div>
          )}

          {/* STEP 7: REVIEW BOOKING */}
          {currentStep === 7 && (
            <div className="booking-step-fade">
              <h2 className="h4 text-serif text-main fw-bold mb-3 border-bottom pb-2">Review Consultation Request</h2>
              <p className="text-muted fs-7 mb-4">Please verify your details before confirming the booking.</p>

              <div className="row g-3">
                <div className="col-12 border-bottom pb-3">
                  <span className="d-block text-muted fs-8 text-uppercase fw-semibold mb-1">Design Studio</span>
                  <div className="d-flex align-items-center gap-3">
                    <img src={selectedCompany?.coverImage} alt={selectedCompany?.name} className="img-thumbnail" style={{ width: '80px', height: '60px', objectFit: 'cover' }} />
                    <div>
                      <h3 className="h6 text-serif text-main fw-bold mb-0">{selectedCompany?.name}</h3>
                      <span className="text-muted fs-8">{selectedCompany?.city}</span>
                    </div>
                  </div>
                </div>

                <div className="col-sm-6">
                  <span className="d-block text-muted fs-8 text-uppercase fw-semibold">Space Category</span>
                  <span className="text-main fw-semibold fs-7">{formData.designCategory}</span>
                </div>

                <div className="col-sm-6">
                  <span className="d-block text-muted fs-8 text-uppercase fw-semibold">Property & Scope</span>
                  <span className="text-main fw-semibold fs-7">{formData.propertyType} &bull; {formData.projectType}</span>
                </div>

                <div className="col-sm-6">
                  <span className="d-block text-muted fs-8 text-uppercase fw-semibold">Estimated Budget</span>
                  <span className="text-main fw-semibold fs-7">{formData.budget}</span>
                </div>

                <div className="col-sm-6">
                  <span className="d-block text-muted fs-8 text-uppercase fw-semibold">Location (City)</span>
                  <span className="text-main fw-semibold fs-7">{formData.city}</span>
                </div>

                <div className="col-12">
                  <span className="d-block text-muted fs-8 text-uppercase fw-semibold mb-2">Selected Material Palette</span>
                  <div className="d-flex flex-wrap gap-2 mt-1">
                    {[
                      ...preferences.wood.map(id => getMaterialById(id)?.name),
                      ...preferences.glass.map(id => getMaterialById(id)?.name),
                      ...preferences.paint.map(id => getMaterialById(id)?.name),
                    ].filter(Boolean).map((name, idx) => (
                      <span key={idx} className="material-selected-badge">
                        {name}
                      </span>
                    )) || <span className="text-muted fs-8">No materials selected</span>}
                  </div>
                </div>

                <div className="col-12">
                  <span className="d-block text-muted fs-8 text-uppercase fw-semibold">Project Vision</span>
                  <p className="text-muted fs-7 mb-0 bg-warm p-3 rounded border" style={{ whiteSpace: 'pre-wrap' }}>
                    {formData.description}
                  </p>
                </div>

                <div className="col-md-6">
                  <span className="d-block text-muted fs-8 text-uppercase fw-semibold">Preferred Schedule</span>
                  <span className="text-accent fw-bold fs-7">
                    {formData.date} &bull; {formData.time}
                  </span>
                </div>

                <div className="col-md-6">
                  <span className="d-block text-muted fs-8 text-uppercase fw-semibold">Client Details</span>
                  <span className="text-main fw-bold fs-7 d-block">{formData.fullName}</span>
                  <span className="text-muted fs-8 d-block">{formData.email} | {formData.phone}</span>
                </div>
              </div>
            </div>
          )}

          {/* Step Actions */}
          <div className="booking-actions d-flex justify-content-between pt-4 mt-4 border-top">
            {currentStep > 1 ? (
              <button
                type="button"
                className="btn btn-luxury-outline px-4 py-2"
                onClick={handleBack}
              >
                ← Back
              </button>
            ) : (
              <div></div> // Spacing
            )}

            {currentStep < 7 ? (
              <button
                type="button"
                className="btn btn-luxury px-5 py-2"
                onClick={handleNext}
              >
                Next Step →
              </button>
            ) : (
              <button
                type="button"
                className="btn btn-luxury px-5 py-2 btn-confirm-booking"
                onClick={handleConfirmBooking}
              >
                Confirm Booking ✓
              </button>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}

export default BookConsultation;
