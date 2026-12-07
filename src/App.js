import React, { useState, useEffect } from "react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import Header from "./components/Header.js";
import Nav from "./components/Nav.js";
import Main from "./components/Main.js";
import Footer from "./components/Footer.js";
import ScrollToTop from "./components/ScrollToTop.js";
import { ThemeProvider } from "./context/ThemeContext.js";
import linksData, { profile } from "./data/linksData.js";
import "./styles/App.css";

function App() {
	const [active, setActive] = useState(false);
	const handleMouseOver = (id) => setActive(id);
	const handleMouseOut = () => setActive(null);

	// Footer visibility
	const [footerVisible, setFooterVisible] = useState(false);
	const [lastScrollY, setLastScrollY] = useState(0);

	useEffect(() => {
		const scrollThreshold = window.scrollY;
		const handleScroll = () => {
			const currentScrollY = window.scrollY;

			if (currentScrollY <= 5) {
				setFooterVisible(false);
			} else if (
				Math.abs(currentScrollY - lastScrollY) > scrollThreshold
			) {
				setFooterVisible(currentScrollY > lastScrollY);
			}

			setLastScrollY(currentScrollY);
		};

		window.addEventListener("scroll", handleScroll, { passive: true });
		return () => window.removeEventListener("scroll", handleScroll);
	}, [lastScrollY]);

	return (
		<ThemeProvider>
			<div className={`app ${footerVisible ? "footer-visible" : ""}`}>
				{/* data={data} // Gravatar profile data, retained for re-enablement. */}
				<Header
					profile={profile}
					active={active}
					setActive={setActive}
				/>
				<Nav />
				<Main
					profile={profile}
					linksData={linksData}
					active={active}
					setActive={setActive}
				/>
				<Footer
					onMouseOver={handleMouseOver}
					onMouseOut={handleMouseOut}
					active={active}
					visible={footerVisible}
				/>
				<SpeedInsights />
				<ScrollToTop />
			</div>
		</ThemeProvider>
	);
}

export default App;
