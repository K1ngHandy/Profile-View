import React from 'react';
import PropTypes from 'prop-types';
import '../styles/Divider.css';

function Divider({ id }) {
	return <hr id={id} className="divider" />;
}

export default Divider;

Divider.propTypes = {
	id: PropTypes.string,
};
