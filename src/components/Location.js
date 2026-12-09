import React from "react";
import PropTypes from "prop-types";
import openExternalUrl from "../utils/openExternalUrl.js";
import "../styles/Location.css";

function Location({ id, location }) {
	const handleLocationClick = () => {
		openExternalUrl(
			`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
				location,
			)}`,
		);
	};

	return (
		<div className="location">
			<button
				type="button"
				id={id || undefined}
				style={{ cursor: "pointer" }}
				onClick={handleLocationClick}
			>
				🧭 {location}
			</button>
		</div>
	);
}

Location.propTypes = {
	id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
	location: PropTypes.string.isRequired,
};

export default Location;
