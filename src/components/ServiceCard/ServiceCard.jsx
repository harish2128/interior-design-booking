import { Link } from 'react-router-dom';
import PropTypes from 'prop-types';
import './ServiceCard.css';

function ServiceCard({ image, name, description, linkTo = '/services' }) {
  return (
    <div className="card-luxury service-card h-100">
      <div className="service-img-wrapper">
        <img src={image} className="card-img-top service-img" alt={name} loading="lazy" />
      </div>
      <div className="card-body service-body d-flex flex-column">
        <h3 className="card-title text-serif h5 fw-bold mb-2 text-main">{name}</h3>
        <p className="card-text text-muted mb-4 flex-grow-1">{description}</p>
        <Link to={linkTo} className="btn-service-explore d-inline-flex align-items-center fw-medium mt-auto">
          Explore Service
          <svg className="ms-2 explore-arrow" width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M1 8H15M15 8L8 1M15 8L8 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </Link>
      </div>
    </div>
  );
}

ServiceCard.propTypes = {
  image: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  linkTo: PropTypes.string
};

export default ServiceCard;
