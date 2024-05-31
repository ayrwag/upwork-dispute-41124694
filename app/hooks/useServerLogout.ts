import axios from 'axios';
import { useCallback } from 'react';

const useServerLogout = () => {
    const serverLogout = useCallback(async (token: string) => {
        if (!token) {
            return;
        }

        try {
            console.log('serverLogout Logging out:', token);
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_API_BASE_URL}/auth/logout`, 
                { token }
            );
        } catch (error) {
            console.error('Logout failed:', error);
        }
    }, []);

    return serverLogout;
};

export default useServerLogout;
