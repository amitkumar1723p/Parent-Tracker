// 📁 src/redux/api/authApi.js
import { baseApi } from './baseApi';

export const childApi = baseApi.injectEndpoints({
    endpoints: builder => ({
        connectToParent: builder.mutation({
            query: body => ({
                url: '/api/connection/v1/request-parent',
                method: 'POST',
                body,
            }),
        }),

        // ✅ Parent -> get all children (CACHED)
        getParentChildren: builder.query({
            query: () => ({
                url: "/api/parent/children/v1",
                method: "GET",
            }),
            providesTags: ["Children"],

            // ✅ caching rules
            keepUnusedDataFor: 300, // 5 min cache alive
            refetchOnReconnect: true,
            refetchOnMountOrArgChange: false,
        }),


        sendChildLiveLocation: builder.mutation({
            query: (body) => ({

                url: "/api/tracking/v1/child/update-live",
                method: "POST",
                body,
            }),
        }),

    })






})

export const {
    useConnectToParentMutation,
    useGetParentChildrenQuery,
    useSendChildLiveLocationMutation

} = childApi;
