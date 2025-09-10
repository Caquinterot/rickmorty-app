// components/LocationDisplay.jsx
function LocationDisplay({ location }) {
	// Fallback solo cuando está vacío
	const dimensionText =
		location?.dimension && String(location.dimension).trim()
			? location.dimension
			: 'No dimension data';

	return (
		<div className="location-display">
			<div className="location-card">
				<h2 className="location-name">{location.name}</h2>

				<div className="location-details">
					<div className="location-detail">
						<div className="detail-label">Type</div>
						<div className="detail-value">{location.type}</div>
					</div>

					<div className="location-detail">
						<div className="detail-label">Dimension</div>
						{/* 👇 Si está vacío, muestra el fallback */}
						<div className="detail-value">{dimensionText}</div>
					</div>

					<div className="location-detail">
						<div className="detail-label">Population</div>
						<div className="detail-value">
							{location.residents.length} Resident
							{location.residents.length !== 1 ? 's' : ''}
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}

export default LocationDisplay;
