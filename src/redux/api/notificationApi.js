

import { baseApi } from "./baseApi";

export const notificationApi = baseApi.injectEndpoints({
  endpoints: builder => ({

    // 🔐 Save FCM token
    saveFcmToken: builder.mutation({
      query: body => ({
        url: "/api/user/fcm-token",
        method: "POST",
        body,
      }),
    }),



    // 🔔 GET all notifications (Inbox)
    getNotifications: builder.query({
      query: () => ({
        url: "/api/notification/v1/get-me",
        method: "GET",
      }),
      providesTags: ["Notifications"],

      // 🧠 Cache zinda rakho
      keepUnusedDataFor: 300, // 5 minutes

      // ❌ Screen re-open pe auto hit mat karo
      refetchOnMountOrArgChange: false,
      // 🔄 App open hone pe refetch
      refetchOnMountOrArgChange: false,

      // 📶 Network wapas aaye to refetch
      refetchOnReconnect: true,
    }),

    // // 👁️ Mark notification as read
    // markNotificationRead: builder.mutation({
    //   query: (notificationId) => ({
    //     url: `/api/notifications/${notificationId}/read`,
    //     method: "POST",
    //   }),
    //   invalidatesTags: ["Notifications"],
    // }),

    // 👁️ Mark all as read (optional)
    // markAllNotificationsRead: builder.mutation({
    //   query: () => ({
    //     url: "/api/notifications/read-all`  ,
    //     method: "POST",
    //   }),
    //   invalidatesTags: ["Notifications"],
    // }),

  }),
});

export const {
  useSaveFcmTokenMutation,
  // useGetNotificationsQuery,
  // useMarkNotificationReadMutation,
  // useMarkAllNotificationsReadMutation,

  useGetNotificationsQuery
} = notificationApi;

