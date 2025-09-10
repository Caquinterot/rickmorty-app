const BASE_URL = 'https://rickandmortyapi.com/api';

export async function getAllLocations() {
	const allLocations = [];
	let nextUrl = `${BASE_URL}/location`;

	while (nextUrl) {
		const response = await fetch(nextUrl);
		const data = await response.json();
		allLocations.push(...data.results);
		nextUrl = data.info.next;
	}

	return allLocations;
}

export async function getLocationByName(name) {
	try {
		const response = await fetch(
			`${BASE_URL}/location/?name=${encodeURIComponent(name)}`,
		);
		const data = await response.json();
		return data.results?.[0] || null;
	} catch (error) {
		return null;
	}
}

// ✅ Mejorado: valida ID, maneja 404 y errores de red
export async function getLocationById(id) {
	const numericId = Number(id);
	if (!Number.isInteger(numericId) || numericId <= 0) return null;

	try {
		const response = await fetch(`${BASE_URL}/location/${numericId}`);
		if (!response.ok) return null; // 404 u otro error -> null
		const location = await response.json();
		// La API devuelve un objeto válido o un error; si viniera con "error" lo tratamos como null
		if (location && !location.error) return location;
		return null;
	} catch (error) {
		return null;
	}
}

export async function getCharactersByUrls(urls) {
	if (!urls || urls.length === 0) return [];

	try {
		// Extraer IDs de personaje desde URLs
		const characterIds = urls.map((url) => {
			const parts = url.split('/');
			return parts[parts.length - 1];
		});

		const response = await fetch(
			`${BASE_URL}/character/${characterIds.join(',')}`,
		);

		// Cuando es 1 solo ID, la API retorna un objeto; si son varios, un array
		if (characterIds.length === 1) {
			const character = await response.json();
			return character && !character.error ? [character] : [];
		} else {
			const characters = await response.json();
			return Array.isArray(characters) ? characters : [];
		}
	} catch (error) {
		return [];
	}
}
