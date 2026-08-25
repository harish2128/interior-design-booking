import PropTypes from 'prop-types';

function SectionTitle({ label, title, subtitle, align = 'center' }) {
  const alignmentClass = align === 'left' ? 'text-start' : align === 'right' ? 'text-end' : 'text-center';
  
  return (
    <div className={`mb-5 ${alignmentClass}`}>
      {label && (
        <span className="text-uppercase text-accent letter-spacing-widest font-heading fs-7 fw-semibold d-block mb-2">
          {label}
        </span>
      )}
      <h2 className="display-6 fw-bold text-serif mb-3 text-main">
        {title}
      </h2>
      {subtitle && (
        <p className="lead text-muted mx-auto" style={{ maxWidth: '600px', fontSize: '1.05rem' }}>
          {subtitle}
        </p>
      )}
    </div>
  );
}

SectionTitle.propTypes = {
  label: PropTypes.string,
  title: PropTypes.string.isRequired,
  subtitle: PropTypes.string,
  align: PropTypes.oneOf(['left', 'center', 'right'])
};

export default SectionTitle;
