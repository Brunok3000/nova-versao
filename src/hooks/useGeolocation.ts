import { useState, useEffect } from 'react';

export interface GeolocationCoordinates {
    lat: number;
    lng: number;
}

export interface GeolocationState {
    coordinates: GeolocationCoordinates | null;
    loading: boolean;
    error: string | null;
}

/**
 * Hook personalizado para obter a geolocalização do usuário (versão mock)
 * Simula a localização em São Paulo até integração com API real
 */
export function useGeolocation(): GeolocationState {
    const [state, setState] = useState<GeolocationState>({
        coordinates: null,
        loading: true,
        error: null,
    });

    useEffect(() => {
        // Simular carregamento
        const timer = setTimeout(() => {
            // Mock: Localização padrão em São Paulo (Avenida Paulista)
            setState({
                coordinates: {
                    lat: -23.5613,
                    lng: -46.6556,
                },
                loading: false,
                error: null,
            });
        }, 500); // Simula delay de API

        return () => clearTimeout(timer);
    }, []);

    return state;
}

/**
 * Hook alternativo para obter geolocalização sob demanda
 */
export function useGeolocationOnDemand() {
    const [state, setState] = useState<GeolocationState>({
        coordinates: null,
        loading: false,
        error: null,
    });

    const requestLocation = () => {
        setState({ coordinates: null, loading: true, error: null });

        setTimeout(() => {
            // Mock: Localização padrão em São Paulo
            setState({
                coordinates: {
                    lat: -23.5613,
                    lng: -46.6556,
                },
                loading: false,
                error: null,
            });
        }, 500);
    };

    return { ...state, requestLocation };
}
