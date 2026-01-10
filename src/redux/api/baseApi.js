import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { getTokens, storeTokens, removeTokens } from '../../utils/keychainStorage';
import { navigate } from '../../navigation/NavigationService';
import { removeAuth } from '../../utils/authStorage';

let isRefreshing = false;
let queue = [];

const processQueue = (error, token = null) => {
  queue.forEach(p => (error ? p.reject(error) : p.resolve(token)));
  queue = [];
};

/**
 * 🔥 RAW BASE QUERY (DO NOT TOUCH)
 */
const rawBaseQuery = fetchBaseQuery({
  baseUrl: 'http://10.100.1.12:4000',

  prepareHeaders: async headers => {
    try {
      const tokens = await getTokens();
      console.log(tokens, "tokens")

      if (tokens?.accessToken) {
        headers.set('Authorization', `Bearer ${tokens.accessToken}`);
      }
    } catch (e) {
      console.log('⚠️ getTokens failed (safe ignore)', e);
    }

    headers.set('x-client-type', 'mobile-app');
    headers.set('Content-Type', 'application/json');
    return headers;
  },
});

export const baseApi = createApi({
  reducerPath: 'api',

  baseQuery: async (args, api, extraOptions) => {
    // console.log('➡️ API REQUEST:', args);

    let result = await rawBaseQuery(args, api, extraOptions);

    // console.log('⬅️ API RESULT:', result);

    /**
     * 🔐 401 HANDLING
     */
    if (result?.error?.status === 401) {
      const code = result.error?.data?.code;

      if (code === 'TOKEN_EXPIRED') {
        if (isRefreshing) {
          return new Promise((resolve, reject) => {
            queue.push({ resolve, reject });
          }).then(() => rawBaseQuery(args, api, extraOptions));
        }

        isRefreshing = true;

        try {
          const tokens = await getTokens();

          const refreshRes = await rawBaseQuery(
            {
              url: '/api/auth/v1/refresh',
              method: 'POST',
              headers: {
                Authorization: `Bearer ${tokens?.refreshToken}`,
              },
            },
            api,
            extraOptions
          );

          isRefreshing = false;

          if (refreshRes?.data?.accessToken) {
            await storeTokens(
              refreshRes.data.accessToken,
              tokens.refreshToken
            );

            processQueue(null, refreshRes.data.accessToken);

            return rawBaseQuery(args, api, extraOptions);
          }

          throw new Error('Refresh failed');
        } catch (err) {
          processQueue(err);

          await removeAuth()
        }
      } else {
        await removeAuth()
      }
    }

    return result;
  },

  tagTypes: ['Notifications'],
  endpoints: () => ({}),
});
