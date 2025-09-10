// components/CharacterGrid.jsx
import CharacterCard from './CharacterCard';

function CharacterGrid({
	characters,
	loading,
	total = 0,
	page = 1,
	pageSize = 9,
}) {
	if (loading) {
		return (
			<div className="character-grid">
				{Array.from({ length: Math.min(pageSize, 8) }).map((_, index) => (
					<div key={index} className="character-card loading-card">
						<div className="loading-avatar"></div>
						<div className="loading-line large"></div>
						<div className="loading-line"></div>
						<div className="loading-line"></div>
						<div className="loading-line"></div>
					</div>
				))}
			</div>
		);
	}

	if (characters.length === 0) {
		return (
			<div className="empty-state">
				<div className="empty-message">
					No characters found for this location.
				</div>
			</div>
		);
	}

	const startIdx = total === 0 ? 0 : (page - 1) * pageSize + 1;
	const endIdx = Math.min(page * pageSize, total);

	return (
		<>
			<div className="summary">
				Showing <strong>{startIdx}</strong>–<strong>{endIdx}</strong> of{' '}
				<strong>{total}</strong> residents
			</div>

			<div className="character-grid">
				{characters.map((character) => (
					<CharacterCard key={character.id} character={character} />
				))}
			</div>
		</>
	);
}

export default CharacterGrid;
