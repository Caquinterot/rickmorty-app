// App.jsx
import { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import SearchForm from './components/SearchForm';
import LocationDisplay from './components/LocationDisplay';
import CharacterGrid from './components/CharacterGrid';
import Pagination from './components/Pagination';
import SectionLoader from './components/SectionLoader';
import {
	getAllLocations,
	getLocationByName,
	getLocationById,
	getCharactersByUrls,
} from './services/api';
import './App.css';

function App() {
	const [locations, setLocations] = useState([]);
	const [currentLocation, setCurrentLocation] = useState(null);
	const [residentUrls, setResidentUrls] = useState([]);
	const [characters, setCharacters] = useState([]);
	const [loading, setLoading] = useState(true);

	// Paginación
	const [page, setPage] = useState(1);
	const [pageSize] = useState(9);
	const totalPages = Math.max(1, Math.ceil(residentUrls.length / pageSize));

	useEffect(() => {
		loadInitialData();
	}, []);

	// Elige una locación aleatoria
	const pickRandomLocation = (list) => {
		if (!Array.isArray(list) || list.length === 0) return null;
		const withResidents = list.filter((l) => (l.residents?.length || 0) > 0);
		const pool = withResidents.length ? withResidents : list;
		const idx = Math.floor(Math.random() * pool.length);
		return pool[idx] || null;
	};

	// Inicializa estados al cambiar de locación
	const initializeLocation = (loc) => {
		setCurrentLocation(loc);
		setResidentUrls(loc?.residents || []);
		setPage(1);
		setCharacters([]);
	};

	// Carga personajes de la página actual
	const loadCharactersForPage = useCallback(
		async (p) => {
			setLoading(true);

			if (!residentUrls || residentUrls.length === 0) {
				setCharacters([]);
				setLoading(false);
				return;
			}

			try {
				const start = (p - 1) * pageSize;
				const end = start + pageSize;
				const slice = residentUrls.slice(start, end);
				const pageCharacters = slice.length
					? await getCharactersByUrls(slice)
					: [];
				setCharacters(pageCharacters);
			} catch (err) {
				console.error('Error loading characters page:', err);
				setCharacters([]);
			} finally {
				setLoading(false);
			}
		},
		[residentUrls, pageSize],
	);

	// Re-cargar cada vez que cambien la página o la lista de residentes
	useEffect(() => {
		if (page >= 1) loadCharactersForPage(page);
	}, [page, residentUrls, loadCharactersForPage]);

	// Carga inicial con locación aleatoria
	const loadInitialData = async () => {
		try {
			setLoading(true);
			const allLocations = await getAllLocations();
			setLocations(allLocations);

			const chosen = pickRandomLocation(allLocations);
			if (chosen) {
				initializeLocation(chosen);
			} else {
				setCurrentLocation(null);
				setResidentUrls([]);
				setCharacters([]);
				setLoading(false);
			}
		} catch (error) {
			console.error('Error loading initial data:', error);
			setLoading(false);
		}
	};

	// Buscar por nombre o ID
	const handleSearch = async (locationQuery) => {
		if (!locationQuery.trim()) return;

		try {
			setLoading(true);
			const query = locationQuery.trim();
			const isNumericId = /^\d+$/.test(query);

			const location = isNumericId
				? await getLocationById(Number(query))
				: await getLocationByName(query);

			if (location) {
				initializeLocation(location);
			} else {
				setCurrentLocation(null);
				setResidentUrls([]);
				setCharacters([]);
				setLoading(false);
			}
		} catch (error) {
			console.error('Error searching location:', error);
			setLoading(false);
		}
	};

	const handlePageChange = (p) => setPage(p);

	// Pantalla de arranque (sin locación aún)
	if (loading && !currentLocation) {
		return (
			<div className="app">
				<div className="loading-container">
					<div className="loading-text">Loading...</div>
				</div>
			</div>
		);
	}

	return (
		<div className="app">
			<div className="container">
				{/* Logo (desde /public) */}
				<Header />

				{/* Buscador (acepta nombre o ID) */}
				<SearchForm
					locations={locations}
					onSearch={handleSearch}
					loading={loading}
				/>

				{currentLocation && (
					<>
						<LocationDisplay location={currentLocation} />

						{loading ? (
							<SectionLoader text="Loading characters..." />
						) : (
							<>
								<CharacterGrid
									characters={characters}
									loading={loading}
									total={residentUrls.length}
									page={page}
									pageSize={pageSize}
								/>
								<Pagination
									currentPage={page}
									totalPages={totalPages}
									onPageChange={handlePageChange}
									disabled={loading}
								/>
							</>
						)}
					</>
				)}
			</div>
		</div>
	);
}

export default App;
