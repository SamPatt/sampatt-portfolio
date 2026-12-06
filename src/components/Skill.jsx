import PropTypes from 'prop-types';

function Skill({ source, alt, title }) {
  return <img src={source} alt={alt} title={title} />;
}

Skill.propTypes = {
  source: PropTypes.string.isRequired,
  alt: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
};

export default Skill;
