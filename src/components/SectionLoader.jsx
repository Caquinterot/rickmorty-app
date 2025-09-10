// src/components/SectionLoader.jsx
import React from 'react';

function SectionLoader({ text = 'Loading data...' }) {
	return (
		<div className="section-loader" role="status" aria-live="polite">
			<span className="spinner" aria-hidden="true"></span>
			<span className="loader-text">{text}</span>
		</div>
	);
}

export default SectionLoader;
