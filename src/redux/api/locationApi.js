import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const locationApi = createApi({
    reducerPath: "locationApi",

    baseQuery: fetchBaseQuery({
        baseUrl: "https://nominatim.openstreetmap.org/",
        prepareHeaders: (headers) => {
            headers.set("User-Agent", "ParentTrackerApp/1.0");
            return headers;
        },
    }),

    endpoints: (builder) => ({
        searchLocation: builder.query({
            query: (text) =>
                `search?q=${encodeURIComponent(text)}&format=json&limit=6`,
        }),
    }),

});

export const { useLazySearchLocationQuery } = locationApi;
