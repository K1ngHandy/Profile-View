import React from 'react';
import PropTypes from 'prop-types';
import '../styles/ScrollToTop.css';

function ScrollToTop({ visible }) {
	const scrollToTop = () => {
		window.scrollTo({ top: 0, behavior: 'smooth' });
	};

	if (!visible) return null;

	return (
		<button
			className="scroll-to-top"
			onClick={scrollToTop}
			aria-label="Scroll to top"
		>
			&#8679;
		</button>
	);
}

ScrollToTop.propTypes = {
	visible: PropTypes.bool.isRequired,
};

export default ScrollToTop;
