import React from "react";
import PropTypes from "prop-types";
import GridItem from "./GridItem.jsx";
import Music from "./Music.jsx";
import Divider from "./Divider.jsx";
import openExternalUrl from "../utils/openExternalUrl.js";
import "../styles/Main.css";

function Main({ profile, linksData, active, onMouseOver, onMouseOut }) {
	const handleClick = openExternalUrl;

	const autoLink = linksData.find((link) => link.id === "auto");
	const bloomLink = linksData.find((link) => link.id === "bloom");
	const musicLink = linksData.find((link) => link.id === "music");
	const usmcLink = linksData.find((link) => link.id === "usmc");
	const wcupaLink = linksData.find((link) => link.id === "wcupa");

	const gridItems = linksData.slice(1, 9).map((link, idx) => ({
		id: `button-${idx + 4}`,
		active: active === `button-${idx + 4}`,
		onClick: () => handleClick(link.url),
		onMouseOver: () => onMouseOver(`button-${idx + 4}`),
		onMouseOut,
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
					<Divider />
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
					<Divider />
					<section>
						<a
							className="link-icon"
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
							className="link-icon"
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
							className="link-icon"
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
				<section id="service">
					<h2>Service</h2>
					<Divider />
					<section>
						<a
							className="link-icon"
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
				<section id="music">
					<h2>Music</h2>
					<Divider id="bottom-divider" />
					<Music
						id={profile.id}
						onMouseOver={onMouseOver}
						onMouseOut={onMouseOut}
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
				<h2>Social</h2>
				<Divider />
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
	onMouseOver: PropTypes.func.isRequired,
	onMouseOut: PropTypes.func.isRequired,
};
