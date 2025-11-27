import { Coordinates } from '@types';

/**
 * Calcula a distância entre duas coordenadas geográficas usando a fórmula de Haversine
 * @param coord1 Primeira coordenada (lat, lng)
 * @param coord2 Segunda coordenada (lat, lng)
 * @returns Distância em quilômetros
 */
export function calculateDistance(
    coord1: Coordinates,
    coord2: Coordinates
): number {
    const R = 6371; // Raio da Terra em km
    const dLat = toRadians(coord2.lat - coord1.lat);
    const dLng = toRadians(coord2.lng - coord1.lng);

    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(toRadians(coord1.lat)) *
        Math.cos(toRadians(coord2.lat)) *
        Math.sin(dLng / 2) *
        Math.sin(dLng / 2);

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const distance = R * c;

    return parseFloat(distance.toFixed(2));
}

/**
 * Converte graus para radianos
 */
function toRadians(degrees: number): number {
    return degrees * (Math.PI / 180);
}

/**
 * Formata a distância para exibição
 * @param distance Distância em km
 * @returns String formatada (ex: "2.5 km" ou "850 m")
 */
export function formatDistance(distance: number): string {
    if (distance < 1) {
        return `${Math.round(distance * 1000)} m`;
    }
    return `${distance.toFixed(1)} km`;
}

/**
 * Ordena um array de itens por proximidade
 * @param items Array de itens com coordenadas
 * @param userLocation Localização do usuário
 * @returns Array ordenado por distância (mais próximo primeiro)
 */
export function sortByDistance<T extends { coordinates?: Coordinates }>(
    items: T[],
    userLocation: Coordinates
): T[] {
    return [...items].sort((a, b) => {
        if (!a.coordinates || !b.coordinates) return 0;

        const distA = calculateDistance(userLocation, a.coordinates);
        const distB = calculateDistance(userLocation, b.coordinates);

        return distA - distB;
    });
}

/**
 * Filtra itens por raio de distância
 * @param items Array de itens com coordenadas
 * @param userLocation Localização do usuário
 * @param maxDistance Distância máxima em km
 * @returns Array filtrado de itens dentro do raio
 */
export function filterByDistance<T extends { coordinates?: Coordinates }>(
    items: T[],
    userLocation: Coordinates,
    maxDistance: number
): T[] {
    return items.filter((item) => {
        if (!item.coordinates) return false;
        const distance = calculateDistance(userLocation, item.coordinates);
        return distance <= maxDistance;
    });
}
