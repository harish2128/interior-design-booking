import { Link } from 'react-router-dom';

// Reusable Components
import Hero from '../../components/Hero/Hero';
import SectionTitle from '../../components/SectionTitle/SectionTitle';
import ServiceCard from '../../components/ServiceCard/ServiceCard';
import DesignerCard from '../../components/DesignerCard/DesignerCard';
import CompanyCard from '../../components/CompanyCard/CompanyCard';

// Static Data
import { 
  servicesData, 
  designersData, 
  companiesData, 
  inspirationsData 
} from '../../data/homeData';

// Styles
import './Home.css';

function Home() {
  return (
    <div className="home-page">
      {/* 1. Hero Section */}
      <Hero />

      {/* 2. Services Preview Section */}
      <section className="section-padding bg-white">
        <div className="container">
          <SectionTitle 
            label="What We Offer" 
            title="Everything You Need to Create Your Perfect Space"
          />
          <div className="row g-4">
            {servicesData.map((service) => (
              <div key={service.id} className="col-xl-3 col-md-6">
                <ServiceCard 
                  image={service.image}
                  name={service.name}
                  description={service.description}
                  linkTo="/services"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. How It Works Section */}
      <section className="section-padding bg-warm border-top border-bottom">
        <div className="container">
          <SectionTitle 
            title="Your Dream Interior in 3 Simple Steps"
            subtitle="Our streamlined process connects you with top talent and verified businesses to ensure a premium design journey."
          />
          
          <div className="row g-4 how-it-works-steps mt-2">
            {/* Step 1 */}
            <div className="col-lg-4 text-center step-item">
              <div className="step-number-container mb-4">
                <span className="step-num text-serif text-accent fw-bold display-5">01</span>
              </div>
              <h3 className="h5 fw-bold text-serif text-main mb-2">Discover</h3>
              <p className="text-muted px-xl-4">
                Explore diverse interior styles, browse professional designer portfolios, and search leading companies.
              </p>
            </div>

            {/* Step 2 */}
            <div className="col-lg-4 text-center step-item">
              <div className="step-number-container mb-4">
                <span className="step-num text-serif text-accent fw-bold display-5">02</span>
              </div>
              <h3 className="h5 fw-bold text-serif text-main mb-2">Compare</h3>
              <p className="text-muted px-xl-4">
                Evaluate interior specialists based on your visual preferences, budget constraints, rating history, and experience.
              </p>
            </div>

            {/* Step 3 */}
            <div className="col-lg-4 text-center step-item">
              <div className="step-number-container mb-4">
                <span className="step-num text-serif text-accent fw-bold display-5">03</span>
              </div>
              <h3 className="h5 fw-bold text-serif text-main mb-2">Book</h3>
              <p className="text-muted px-xl-4">
                Schedule a consultation with your preferred designer or company to initiate your project customization.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Featured Designers Section */}
      <section className="section-padding bg-white">
        <div className="container">
          <SectionTitle 
            label="Meet the Experts" 
            title="Designers Who Bring Ideas to Life"
          />
          <div className="row g-4">
            {designersData.map((designer) => (
              <div key={designer.id} className="col-lg-4 col-md-6 mx-auto">
                <DesignerCard designer={designer} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Company Comparison Preview Section */}
      <section className="section-padding bg-warm border-top border-bottom">
        <div className="container">
          <SectionTitle 
            label="Compare & Choose" 
            title="Find the Right Interior Company for You"
          />
          <div className="row g-4">
            {companiesData.map((company) => (
              <div key={company.id} className="col-xl-3 col-md-6">
                <CompanyCard 
                  name={company.name}
                  rating={company.rating}
                  startingPrice={company.startingPrice}
                  specialty={company.specialty}
                  linkTo="/companies"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Inspiration Section */}
      <section className="section-padding bg-white">
        <div className="container">
          <SectionTitle 
            title="Find Inspiration for Every Room"
            subtitle="Browse high-end architectural and space layouts curated by our design community."
          />
          
          <div className="row g-4 inspiration-grid">
            {inspirationsData.map((inspire) => (
              <div key={inspire.id} className="col-lg-6 col-md-6">
                <Link 
                  to={`/designs?category=${encodeURIComponent(inspire.category)}`}
                  className="inspiration-item rounded overflow-hidden position-relative d-block text-decoration-none"
                  aria-label={`View ${inspire.category} designs`}
                >
                  <img 
                    src={inspire.image} 
                    alt={`${inspire.category} Design Inspiration`} 
                    className="img-fluid w-100 inspire-img" 
                    loading="lazy"
                  />
                  <div className="inspiration-overlay d-flex align-items-end p-4">
                    <div className="inspiration-details p-3 w-100 d-flex justify-content-between align-items-center">
                      <span className="inspire-category text-serif text-white h5 fw-bold mb-0">
                        {inspire.category}
                      </span>
                      <span className="inspire-view-tag text-uppercase fw-semibold text-accent letter-spacing-wide fs-7">
                        View Space &rarr;
                      </span>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Booking CTA Section */}
      <section className="section-padding bg-luxury-dark text-center position-relative overflow-hidden">
        {/* Subtle background decoration */}
        <div className="cta-glow-element"></div>
        
        <div className="container position-relative z-2 py-4">
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <h2 className="display-5 text-serif fw-bold text-white mb-3">
                Ready to Transform Your Space?
              </h2>
              <p className="lead text-muted-light mb-5 mx-auto" style={{ maxWidth: '600px', fontSize: '1.1rem' }}>
                Connect with experienced interior designers and start planning your dream space today. Consultations are complimentary and completely customized.
              </p>
              <Link to="/contact" className="btn btn-luxury px-5 py-3 fs-6">
                Book Free Consultation
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
