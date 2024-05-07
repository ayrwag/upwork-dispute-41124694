// hooks/useApi.ts
import axios from 'axios';
import { useState } from 'react';
import { useAuthConfig } from '../hooks/useAuthConfig';
import { createAuthHeaders } from '../../lib/utils';

interface ApiResponse<T> {
  data: T | null;
  error: string | null;
  flag: boolean; // true for HTTP 402 (used for insufficient coins)
}

function useApi<T = any>() {
  const [response, setResponse] = useState<ApiResponse<T>>({
    data: null,
    error: null,
    flag: false, // Initially false
  });

  const headers = createAuthHeaders(useAuthConfig());
  const callApi = async (
    url: string, 
    token: string, 
    method: 'get' | 'post' | 'put' | 'delete', 
    data?: any, 
    config?: any
  ) => {
    // HEY FUTURE BRETT - this method wasn't fully updated to use the new headers when I refactored AuthConfig.
    //                          -- Past Brett
    try {
      const headers = createAuthHeaders(token);
      const axiosResponse = await axios[method](url, data, config);
      const flag = axiosResponse.status === 402;
      setResponse({ data: axiosResponse.data, error: null, flag });
    } catch (error: any) {
      if (axios.isAxiosError(error) && error.response) {
        const flag = error.response.status === 402; // Example condition
        setResponse({
          data: null,
          error: error.response.data.message || 'An unexpected error occurred',
          flag,
        });
      } else {
        setResponse({ data: null, error: 'An unexpected error occurred', flag: false });
      }
    }
  };

  return { response, callApi };
}

export default useApi;
