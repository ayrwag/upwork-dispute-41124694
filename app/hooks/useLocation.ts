// hooks/useLocation.ts
import { useState, useEffect } from 'react';
import axios from 'axios';
import { createAuthHeaders } from '../../lib/utils';
import { useAuthConfig } from './useAuthConfig';

export interface Location {
    userlocationid: number;
    userid: number;
    locationtype: 'birth' | 'current';
    displayname: string;
    latitude: number;
    longitude: number;
    timezone?: string;
    createdat: string;
    updatedat: string;
}

export interface LocationSearchResult {
    displayname: string;
    latitude: number;
    longitude: number;
}

interface UseLocationReturn {
    location: Location | null;
    loading: boolean;
    error: string | null;
    saveLocation: (locationData: Omit<Location, 'userlocationid' | 'userid' | 'createdat' | 'updatedat'>) => Promise<Location>;
    updateLocation: (locationData: Partial<Location>) => Promise<Location>;
    searchLocations: (query: string) => Promise<LocationSearchResult[]>;
}

export const useLocation = (locationType: 'birth' | 'current'): UseLocationReturn => {
    const token = useAuthConfig();
    const [location, setLocation] = useState<Location | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchLocation = async () => {
            if (!token || token === 'invalid token') {
                setLoading(false);
                return;
            }

            try {
                const response = await axios.get(
                    `${process.env.NEXT_PUBLIC_API_BASE_URL}/locations`,
                    createAuthHeaders(token)
                );
                const locationData = response.data.find((loc: Location) => loc.locationtype === locationType);
                setLocation(locationData || null);
            } catch (error) {
                setError('Error fetching location');
                console.error('Error fetching location:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchLocation();
    }, [token, locationType]);

    const saveLocation = async (locationData: Omit<Location, 'userlocationid' | 'userid' | 'createdat' | 'updatedat'>): Promise<Location> => {
        try {
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_API_BASE_URL}/locations`,
                locationData,
                createAuthHeaders(token)
            );
            setLocation(response.data);
            setError(null);
            return response.data;
        } catch (error) {
            const errorMessage = 'Error saving location';
            setError(errorMessage);
            console.error(errorMessage, error);
            throw error;
        }
    };

    const updateLocation = async (locationData: Partial<Location>): Promise<Location> => {
        try {
            const response = await axios.put(
                `${process.env.NEXT_PUBLIC_API_BASE_URL}/locations/${locationType}`,
                locationData,
                createAuthHeaders(token)
            );
            setLocation(response.data);
            setError(null);
            return response.data;
        } catch (error) {
            const errorMessage = 'Error updating location';
            setError(errorMessage);
            console.error(errorMessage, error);
            throw error;
        }
    };

    const searchLocations = async (query: string): Promise<LocationSearchResult[]> => {
        try {
            const response = await axios.get(
                `${process.env.NEXT_PUBLIC_API_BASE_URL}/locations/search?query=${encodeURIComponent(query)}`,
                createAuthHeaders(token)
            );
            return response.data;
        } catch (error) {
            const errorMessage = 'Error searching locations';
            console.error(errorMessage, error);
            throw error;
        }
    };

    return {
        location,
        loading,
        error,
        saveLocation,
        updateLocation,
        searchLocations
    };
};
