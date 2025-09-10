import { useState, useMemo } from 'react';

function SearchForm({ locations, onSearch, loading }) {
	const [searchQuery, setSearchQuery] = useState('');
	const [showSuggestions, setShowSuggestions] = useState(false);

	// Detecta si el input es numérico (para que App.jsx busque por ID al enviar)
	const isNumericId = useMemo(
		() => /^\d+$/.test(searchQuery.trim()),
		[searchQuery],
	);

	const filteredLocations = useMemo(() => {
		const q = searchQuery.trim().toLowerCase();
		if (!q) return [];
		// sugerencias por nombre o por coincidencia con ID, pero sin el botón “Buscar por ID”
		return locations
			.filter((loc) => {
				const byName = loc.name.toLowerCase().includes(q);
				const byId = String(loc.id).includes(q);
				return byName || byId;
			})
			.slice(0, 10);
	}, [locations, searchQuery]);

	const handleSubmit = (e) => {
		e.preventDefault();
		const q = searchQuery.trim();
		if (!q) return;
		// Si es numérico, App.jsx resolverá por ID; si no, por nombre
		onSearch(q);
		setShowSuggestions(false);
	};

	const handleSuggestionClick = (value) => {
		setSearchQuery(String(value));
		onSearch(String(value));
		setShowSuggestions(false);
	};

	return (
		<div className="search-form">
			<form onSubmit={handleSubmit}>
				<div className="search-container">
					<div className="search-input-container">
						<input
							type="text"
							value={searchQuery}
							onChange={(e) => {
								setSearchQuery(e.target.value);
								setShowSuggestions(true);
							}}
							onFocus={() => setShowSuggestions(true)}
							onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
							placeholder="Enter a location id or name"
							className="search-input"
							disabled={loading}
						/>

						{showSuggestions && filteredLocations.length > 0 && (
							<div className="suggestions-dropdown">
								{/* Ya NO mostramos el botón “Buscar por ID: X” */}
								{filteredLocations.map((location) => (
									<button
										key={location.id}
										type="button"
										onClick={() => handleSuggestionClick(location.name)}
										className="suggestion-item"
										title={`ID: ${location.id}`}
									>
										<span style={{ opacity: 0.9 }}>{location.name}</span>
										<span style={{ opacity: 0.6, marginLeft: 8 }}>
											— ID: {location.id}
										</span>
									</button>
								))}
							</div>
						)}
					</div>

					<button
						type="submit"
						disabled={loading || !searchQuery.trim()}
						className="search-button"
					>
						{loading ? 'Searching...' : 'Search'}
					</button>
				</div>
			</form>
		</div>
	);
}

export default SearchForm;
