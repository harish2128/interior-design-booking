import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { registerUser, checkEmailExists } from '../../services/api';
import './Register.css';

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });

  const [errors, setErrors] = useState({});
  const [generalError, setGeneralError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    setGeneralError('');
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full Name is required.';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email address.';
    }

    const cleanPhone = formData.phone.replace(/[\s-()]/g, '');
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required.';
    } else if (!/^\d{10}$/.test(cleanPhone)) {
      newErrors.phone = 'Please enter a valid 10-digit phone number.';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required.';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters.';
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password.';
    } else if (formData.confirmPassword !== formData.password) {
      newErrors.confirmPassword = 'Passwords do not match.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    // Check if email already exists
    checkEmailExists(formData.email.trim())
      .then((existingUsers) => {
        if (existingUsers && existingUsers.length > 0) {
          setGeneralError('An account with this email already exists.');
          return;
        }

        const newUser = {
          name: formData.fullName.trim(),
          fullName: formData.fullName.trim(), // keep both for backward compatibility
          email: formData.email.trim(),
          phone: formData.phone.trim(),
          password: formData.password,
          role: 'user',
          createdAt: new Date().toISOString(),
        };

        return registerUser(newUser);
      })
      .then((savedUser) => {
        if (!savedUser) return; // Duplicate email was hit

        // Save backup users list in localStorage too
        try {
          const existingRaw = localStorage.getItem('interiorspace_users');
          const localUsers = existingRaw ? JSON.parse(existingRaw) : [];
          localUsers.push(savedUser);
          localStorage.setItem('interiorspace_users', JSON.stringify(localUsers));
        } catch (e) {
          console.error('Error saving local users backup:', e);
        }

        // Log the user in
        localStorage.setItem('interiorspace_current_user', JSON.stringify(savedUser));

        // Notify other parts of the application (e.g. Navbar)
        window.dispatchEvent(new Event('auth_change'));

        // Redirect to profile
        navigate('/profile');
      })
      .catch((err) => {
        console.error('Registration failed:', err);
        setGeneralError('Something went wrong. Please try again.');
      });
  };

  return (
    <div className="auth-page bg-warm py-5 d-flex align-items-center justify-content-center">
      <div className="container" style={{ maxWidth: '500px' }}>
        <div className="card-luxury p-4 p-md-5 bg-white border shadow-subtle">
          
          <div className="text-center mb-4">
            <span className="text-uppercase text-accent letter-spacing-widest fs-8 fw-bold d-block mb-2">
              Join InteriorSpace
            </span>
            <h1 className="h3 text-serif text-main fw-bold">Create Your Account</h1>
            <div className="w-15 mx-auto bg-accent mt-3" style={{ height: '2px', width: '40px' }} />
          </div>

          {generalError && (
            <div className="alert alert-danger fs-7 py-2 text-center" role="alert">
              {generalError}
            </div>
          )}

          <form onSubmit={handleSubmit} className="auth-form mt-2">
            
            {/* Full Name */}
            <div className="mb-3">
              <label className="form-label text-muted fs-8 text-uppercase fw-bold">Full Name *</label>
              <input
                type="text"
                name="fullName"
                className={`form-control ${errors.fullName ? 'is-invalid' : ''}`}
                placeholder="Enter your full name"
                value={formData.fullName}
                onChange={handleChange}
              />
              {errors.fullName && <div className="invalid-feedback">{errors.fullName}</div>}
            </div>

            {/* Email Address */}
            <div className="mb-3">
              <label className="form-label text-muted fs-8 text-uppercase fw-bold">Email Address *</label>
              <input
                type="email"
                name="email"
                className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                placeholder="name@example.com"
                value={formData.email}
                onChange={handleChange}
              />
              {errors.email && <div className="invalid-feedback">{errors.email}</div>}
            </div>

            {/* Phone Number */}
            <div className="mb-3">
              <label className="form-label text-muted fs-8 text-uppercase fw-bold">Phone Number *</label>
              <input
                type="tel"
                name="phone"
                className={`form-control ${errors.phone ? 'is-invalid' : ''}`}
                placeholder="10-digit mobile number"
                value={formData.phone}
                onChange={handleChange}
              />
              {errors.phone && <div className="invalid-feedback">{errors.phone}</div>}
            </div>

            {/* Password */}
            <div className="mb-3">
              <label className="form-label text-muted fs-8 text-uppercase fw-bold">Password *</label>
              <input
                type="password"
                name="password"
                className={`form-control ${errors.password ? 'is-invalid' : ''}`}
                placeholder="Min 6 characters"
                value={formData.password}
                onChange={handleChange}
              />
              {errors.password && <div className="invalid-feedback">{errors.password}</div>}
            </div>

            {/* Confirm Password */}
            <div className="mb-4">
              <label className="form-label text-muted fs-8 text-uppercase fw-bold">Confirm Password *</label>
              <input
                type="password"
                name="confirmPassword"
                className={`form-control ${errors.confirmPassword ? 'is-invalid' : ''}`}
                placeholder="Re-enter password"
                value={formData.confirmPassword}
                onChange={handleChange}
              />
              {errors.confirmPassword && <div className="invalid-feedback">{errors.confirmPassword}</div>}
            </div>

            <button type="submit" className="btn btn-luxury w-100 py-3 mb-3 font-heading fs-7">
              CREATE ACCOUNT
            </button>

            <div className="text-center fs-7 text-muted mt-3">
              Already have an account?{' '}
              <Link to="/login" className="text-accent fw-bold decoration-none">
                Sign In
              </Link>
            </div>

          </form>

        </div>
      </div>
    </div>
  );
}

export default Register;
