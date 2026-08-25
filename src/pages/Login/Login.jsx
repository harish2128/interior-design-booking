import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Login.css';

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: '',
    password: '',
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

    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required.';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    try {
      const existingUsersRaw = localStorage.getItem('interiorspace_users');
      const users = existingUsersRaw ? JSON.parse(existingUsersRaw) : [];

      // Look up account matching credentials
      const foundUser = users.find(
        (u) =>
          u.email.toLowerCase() === formData.email.trim().toLowerCase() &&
          u.password === formData.password
      );

      if (!foundUser) {
        setGeneralError('Invalid email or password.');
        return;
      }

      // Successful login
      localStorage.setItem('interiorspace_current_user', JSON.stringify(foundUser));

      // Notify Navbar & siblings
      window.dispatchEvent(new Event('auth_change'));

      // Redirect to profile
      navigate('/profile');
    } catch (err) {
      console.error('Login error:', err);
      setGeneralError('An unexpected error occurred. Please try again.');
    }
  };

  return (
    <div className="auth-page bg-warm py-5 d-flex align-items-center justify-content-center">
      <div className="container" style={{ maxWidth: '460px' }}>
        <div className="card-luxury p-4 p-md-5 bg-white border shadow-subtle">
          
          <div className="text-center mb-4">
            <span className="text-uppercase text-accent letter-spacing-widest fs-8 fw-bold d-block mb-2">
              Welcome Back
            </span>
            <h1 className="h3 text-serif text-main fw-bold">Sign In to Your Account</h1>
            <div className="w-15 mx-auto bg-accent mt-3" style={{ height: '2px', width: '40px' }} />
          </div>

          {generalError && (
            <div className="alert alert-danger fs-7 py-2 text-center" role="alert">
              {generalError}
            </div>
          )}

          <form onSubmit={handleSubmit} className="auth-form mt-2">
            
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

            {/* Password */}
            <div className="mb-4">
              <label className="form-label text-muted fs-8 text-uppercase fw-bold">Password *</label>
              <input
                type="password"
                name="password"
                className={`form-control ${errors.password ? 'is-invalid' : ''}`}
                placeholder="Enter password"
                value={formData.password}
                onChange={handleChange}
              />
              {errors.password && <div className="invalid-feedback">{errors.password}</div>}
            </div>

            <button type="submit" className="btn btn-luxury w-100 py-3 mb-3 font-heading fs-7">
              SIGN IN
            </button>

            <div className="text-center fs-7 text-muted mt-3">
              Don't have an account?{' '}
              <Link to="/register" className="text-accent fw-bold decoration-none">
                Create Account
              </Link>
            </div>

          </form>

        </div>
      </div>
    </div>
  );
}

export default Login;
