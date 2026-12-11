import React, { useState, useEffect, useRef } from "react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import Header from "./components/Header.jsx";
import Nav from "./components/Nav.jsx";
import Main from "./components/Main.jsx";
import Footer from "./components/Footer.jsx";
import Location from "./components/Location.jsx";
import ScrollToTop from "./components/ScrollToTop.jsx";
import { ThemeProvider } from "./context/ThemeContext.jsx";
import linksData, { profile } from "./data/linksData.js";
import useScrollPosition from "./hooks/useScrollPosition.js";
import "./styles/App.css";

function App() {
	const [active, setActive] = useState(false);
	const handleMouseOver = (id) => setActive(id);
	const handleMouseOut = () => setActive(null);

	const [footerVisible, setFooterVisible] = useState(false);
	const scrollY = useScrollPosition();
	const previousScrollY = useRef(scrollY);

	useEffect(() => {
		if (scrollY <= 5) {
			setFooterVisible(false);
		} else if (scrollY !== previousScrollY.current) {
			setFooterVisible(scrollY > previousScrollY.current);
		}

		previousScrollY.current = scrollY;
	}, [scrollY]);

	return (
		<ThemeProvider>
			<div className={`app ${footerVisible ? "footer-visible" : ""}`}>
				<Header
					profile={profile}
					active={active}
					setActive={setActive}
				/>
				<Nav />
				<Location location={profile.location} />
				<Main
					profile={profile}
					linksData={linksData}
					active={active}
					onMouseOver={handleMouseOver}
					onMouseOut={handleMouseOut}
				/>
				<Footer
					onMouseOver={handleMouseOver}
					onMouseOut={handleMouseOut}
					active={active}
					visible={footerVisible}
				/>
				<SpeedInsights />
				<ScrollToTop visible={scrollY > 100} />
			</div>
		</ThemeProvider>
	);
}

export default App;
