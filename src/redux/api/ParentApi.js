// 📁 src/redux/api/authApi.js
import { baseApi } from './baseApi';

export const childApi = baseApi.injectEndpoints({
    endpoints: builder => ({
        approveConnection: builder.mutation({
            query: body => ({
                url: '/api/connection/v1/approve-connection',
                method: 'POST',
                body,
            }),
        }),

        rejectConnection: builder.mutation({
            query: body => ({
                url: '/api/connection/v1/reject-connection',
                method: 'POST',
                body,
            }),
        }),
    }),
});
export const {
    useApproveConnectionMutation,
    useRejectConnectionMutation,
} = childApi;


