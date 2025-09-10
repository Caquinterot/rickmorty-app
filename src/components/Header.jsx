import React from 'react';

function Header() {
	return (
		<header className="app-header" role="banner">
			<div className="header-inner">
				<img
					src="/rick-morty.jpg" // 👈 ruta exacta en /public
					alt="Rick and Morty"
					className="app-logo"
					loading="eager"
					decoding="async"
				/>
			</div>
		</header>
	);
}

export default Header;
