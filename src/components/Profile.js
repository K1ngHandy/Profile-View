import React from "react";
import GridItem from "./GridItem.js";
import Music from "./Music.js";
import Divider from "./Divider.js";
import "../styles/Profile.css";

function Profile(props) {
	const {
		id,
		username,
		onMouseOver,
		onMouseOut,
		onClick,
		active,
		auto,
		bloom,
		music,
		usmc,
		wcupa,
		gridItems,
	} = props;

	return (
		<div className="profile">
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
								src={auto?.icon}
								id="auto-icon"
								alt={auto?.alt}
							/>
						</a>
						<a
							className="school icon"
							href="https://www.bloomtech.com/"
							target="_blank"
							rel="noopener noreferrer"
						>
							<img
								src={bloom?.icon}
								id="bloom-icon"
								alt={bloom?.alt}
							/>
						</a>
						<a
							className="school icon"
							href={wcupa?.url}
							target="_blank"
							rel="noopener noreferrer"
						>
							<img
								src={wcupa?.icon}
								id="wcupa-icon"
								alt={wcupa?.alt}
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
							href={usmc?.url}
							target="_blank"
							rel="noopener noreferrer"
						>
							<img
								src={usmc?.icon}
								id="usmc-icon"
								alt={usmc?.alt}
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
						id={id}
						onMouseOver={onMouseOver}
						onMouseOut={onMouseOut}
						onClick={onClick}
						active={active === "music"}
						username={username}
						icon={music?.icon}
						name={music?.name}
						alt={music?.alt}
						url={music?.url}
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
		</div>
	);
}

export default Profile;
