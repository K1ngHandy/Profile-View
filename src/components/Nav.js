import "../styles/Nav.css";

function Nav() {
	return (
		<nav className="navbar">
			<ul className="menu">
				<li>
					<a href="#education">Education</a>
				</li>
				<li>
					<a href="#schools">Schools</a>
				</li>
				<li>
					<a href="#service">Service</a>
				</li>
				<li>
					<a href="#music">Music</a>
				</li>
				<li>
					<a href="#social">Social</a>
				</li>
			</ul>
		</nav>
	);
}

export default Nav;
