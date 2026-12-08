import React from "react";
import PropTypes from "prop-types";
import GridItem from "./GridItem.js";
import Music from "./Music.js";
import Divider from "./Divider.js";
import "../styles/Main.css";

function Main({ profile, linksData, active, setActive }) {
	const handleMouseOver = (id) => setActive(id);
	const handleMouseOut = () => setActive(null);
	const handleClick = (url) =>
		window.open(url, "_blank", "noopener,noreferrer");

	const autoLink = linksData.find((link) => link.id === "auto");
	const bloomLink = linksData.find((link) => link.id === "bloom");
	const musicLink = linksData.find((link) => link.id === "music");
	const usmcLink = linksData.find((link) => link.id === "usmc");
	const wcupaLink = linksData.find((link) => link.id === "wcupa");

	const gridItems = linksData.slice(1, 9).map((link, idx) => ({
		id: `button-${idx + 4}`,
		active: active === `button-${idx + 4}`,
		onClick: () => handleClick(link.url),
		onMouseOver: () => handleMouseOver(`button-${idx + 4}`),
		onMouseOut: handleMouseOut,
		title: link.name,
		icon: link.icon,
		name: link.name,
		alt: link.alt,
	}));

	return (
		<main className="main">
			<section>
				<section id="education">
					<h2>Education</h2>
					<h3>Computer Science Major</h3>
					<p>
						Full Stack web and data science developer with a solid
						foundation in Git, HTML, CSS, Java, JavaScript, Python,
						React, Swift, Node.js, Material UI, and other modern UI
						frameworks.
					</p>
					<h3>Advanced Automotive Training</h3>
					<p>
						Professional Automotive Technician training with
						hands-on expertise in diagnostics, repair, and
						maintenance of various vehicle systems. Skilled in using
						advanced diagnostic tools and equipment to identify and
						resolve complex automotive issues.
					</p>
				</section>
				<section id="schools">
					<h2>Schools</h2>
					<section>
						<a
							className="school icon"
							href="https://autotraining.edu/"
							target="_blank"
							rel="noopener noreferrer"
						>
							<img
								src={autoLink?.icon}
								id="auto-icon"
								alt={autoLink?.alt}
							/>
						</a>
						<a
							className="school icon"
							href="https://www.bloomtech.com/"
							target="_blank"
							rel="noopener noreferrer"
						>
							<img
								src={bloomLink?.icon}
								id="bloom-icon"
								alt={bloomLink?.alt}
							/>
						</a>
						<a
							className="school icon"
							href={wcupaLink?.url}
							target="_blank"
							rel="noopener noreferrer"
						>
							<img
								src={wcupaLink?.icon}
								id="wcupa-icon"
								alt={wcupaLink?.alt}
							/>
						</a>
					</section>
				</section>
				<Divider />
				<section id="service">
					<h2>Service</h2>
					<section>
						<a
							className="usmc award"
							href={usmcLink?.url}
							target="_blank"
							rel="noopener noreferrer"
						>
							<img
								src={usmcLink?.icon}
								id="usmc-icon"
								alt={usmcLink?.alt}
							/>
						</a>
						<div className="military-vet-text">
							<h3>Military Veteran</h3>
							<p>USMC Reserves</p>
							<p>E5 Sergeant</p>
						</div>
					</section>
				</section>
				<Divider />
				<section id="music">
					<Music
						id={profile.id}
						onMouseOver={handleMouseOver}
						onMouseOut={handleMouseOut}
						onClick={handleClick}
						active={active === "music"}
						username={profile.username}
						icon={musicLink?.icon}
						name={musicLink?.name}
						alt={musicLink?.alt}
						url={musicLink?.url}
					/>
				</section>
			</section>
			<aside id="social">
				{gridItems.map((item, idx) => (
					<GridItem
						key={idx}
						{...item}
					/>
				))}
			</aside>
		</main>
	);
}

export default Main;

Main.propTypes = {
	profile: PropTypes.shape({
		id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
		username: PropTypes.string,
		location: PropTypes.string,
	}).isRequired,
	linksData: PropTypes.arrayOf(
		PropTypes.shape({
			id: PropTypes.string,
			name: PropTypes.string,
			icon: PropTypes.string,
			alt: PropTypes.string,
			url: PropTypes.string,
			username: PropTypes.string,
		}),
	).isRequired,
	active: PropTypes.oneOfType([PropTypes.string, PropTypes.bool]),
	setActive: PropTypes.func.isRequired,
};
