function CharacterCard({ character }) {
	const getStatusClass = (status) => {
		switch (status.toLowerCase()) {
			case 'alive':
				return 'status-alive';
			case 'dead':
				return 'status-dead';
			default:
				return 'status-unknown';
		}
	};

	const getEpisodeCount = () => {
		const count = character.episode.length;
		return `${count} episode${count !== 1 ? 's' : ''}`;
	};

	return (
		<div className="character-card">
			{/* Character Avatar */}
			<div className="character-avatar-container">
				<img
					src={character.image}
					alt={character.name}
					className="character-avatar"
				/>

				{/* Status Badge */}
				<div className="status-badge">
					<div
						className={`status-dot ${getStatusClass(character.status)}`}
					></div>
					<span className="status-text">{character.status}</span>
				</div>
			</div>

			{/* Character Name */}
			<h2 className="character-name">{character.name}</h2>

			{/* Character Details */}
			<div className="character-details">
				<div className="detail-row">
					<span className="detail-label">Species:</span>
					<span className="detail-value">{character.species}</span>
				</div>

				<div className="detail-row">
					<span className="detail-label">Origin:</span>
					<span className="detail-value">{character.origin.name}</span>
				</div>

				<div className="detail-row">
					<span className="detail-label">Gender:</span>
					<span className="detail-value">{character.gender}</span>
				</div>

				<div className="detail-row">
					<span className="detail-label">Episodes:</span>
					<span className="detail-value">{getEpisodeCount()}</span>
				</div>
			</div>
		</div>
	);
}

export default CharacterCard;
