// app/hooks/useApi.ts
'use client';
import axios, { AxiosRequestConfig } from 'axios';
import { useState, useCallback } from 'react';
import { useAuthConfig } from './useAuthConfig';
import { createAuthHeaders } from '../../lib/utils';

interface ApiResponse<T> {
  data: T | null;
  error: string | null;
  flag: boolean;
}

function useApi<T = any>() {
  const [response, setResponse] = useState<ApiResponse<T>>({
    data: null,
    error: null,
    flag: false,
  });

  const token = useAuthConfig();

  const callApi = useCallback(
    async (
      url: string, 
      method: 'get' | 'post' | 'put' | 'delete', 
      data?: any, 
      config: AxiosRequestConfig = {}
    ) => {
      if (!token || token === 'invalid token') {
        setResponse({ data: null, error: 'Invalid token', flag: false });
        return;
      }

      const { headers } = createAuthHeaders(token);

      try {
        const axiosResponse = await axios({
          url,
          method,
          data,
          headers,
          ...config,
        });
        const flag = axiosResponse.status === 402;
        setResponse({ data: axiosResponse.data, error: null, flag });
      } catch (error: any) {
        if (axios.isAxiosError(error) && error.response) {
          const flag = error.response.status === 402;
          setResponse({
            data: null,
            error: error.response.data.message || 'An unexpected error occurred',
            flag,
          });
        } else {
          setResponse({ data: null, error: 'An unexpected error occurred', flag: false });
        }
      }
    },
    [token]
  );

  return { response, callApi };
}

export default useApi;
