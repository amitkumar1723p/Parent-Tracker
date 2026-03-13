


import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { getTokens, storeTokens } from '../../utils/keychainStorage';
import { removeAuth } from '../../utils/authStorage';
import { ENV } from "../../../config/env";



console.log(ENV.BASE_URL, "ENV.BASE_URL")
let isRefreshing = false;
let queue = [];

/**
 * 🔁 Resolve / Reject queued requests
 */
const processQueue = (error, token = null) => {
  queue.forEach(p =>
    error ? p.reject(error) : p.resolve(token)
  );
  queue = [];
};

/**
 * 🔥 RAW BASE QUERY
 * - Adds accessToken automatically
 * - BUT allows skipping auth for refresh call
 */
const rawBaseQuery = fetchBaseQuery({
  baseUrl: ENV.BASE_URL,
  // baseUrl: 'http://10.57.240.12:4000',



  prepareHeaders: async (headers, { extra }) => {

    console.log(headers)
    // 🚫 Refresh API → do NOT attach access token
    if (extra?.skipAuth) {
      return headers;
    }

    console.log(ENV.BASE_URL, "ENV.BASE_URL")
    const tokens = await getTokens();
    if (tokens?.accessToken) {
      headers.set('Authorization', `Bearer ${tokens.accessToken}`);
    }

    headers.set('x-client-type', 'mobile-app');
    headers.set('Content-Type', 'application/json');
    return headers;
  },
});

export const baseApi = createApi({
  reducerPath: 'api',

  baseQuery: async (args, api, extraOptions) => {
    let result = await rawBaseQuery(args, api, extraOptions);

    // 🔐 HANDLE 401
    if (result?.error?.status === 401) {
      const code = result.error?.data?.code;

      // 🔁 ONLY ACCESS TOKEN EXPIRED
      if (code === 'TOKEN_EXPIRED') {

        // ⏸ Already refreshing → wait
        if (isRefreshing) {
          return new Promise((resolve, reject) => {
            queue.push({ resolve, reject });
          }).then(() => rawBaseQuery(args, api, extraOptions));
        }

        isRefreshing = true;

        try {
          const tokens = await getTokens();
          if (!tokens?.refreshToken) {
            throw new Error('No refresh token');
          }

          // 🔄 REFRESH CALL (skipAuth = true)
          const refreshRes = await rawBaseQuery(
            {
              url: '/api/auth/v1/refresh',
              method: 'POST',
              headers: {
                Authorization: `Bearer ${tokens.refreshToken}`,
              },
            },
            { ...api, extra: { skipAuth: true } },
            extraOptions
          );

          isRefreshing = false;

          if (refreshRes?.data?.accessToken) {
            // 💾 Save new access token
            await storeTokens(
              refreshRes.data.accessToken,
              tokens.refreshToken
            );

            processQueue(null, refreshRes.data.accessToken);

            // 🔁 Retry original request
            console.log(args, api, extraOptions, "-------------------------")
            return rawBaseQuery(args, api, extraOptions);
          }

          throw new Error('Refresh failed');
        } catch (err) {
          console.log('❌ Refresh failed → logout', err);

          isRefreshing = false;
          processQueue(err);

          await removeAuth();

          return result;
        }
      }

      // ❌ INVALID TOKEN / USER BLOCKED / REFRESH FAIL
      await removeAuth();
    }

    return result;
  },

  tagTypes: ['Notifications'],
  endpoints: () => ({}),
});
