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












    }),
});
export const {
    useConnectToParentMutation,


} = childApi;
