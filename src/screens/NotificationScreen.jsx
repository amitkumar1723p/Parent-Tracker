import React, { useEffect, useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    Pressable,
} from "react-native";


import { useGetNotificationsQuery } from '../redux/api/notificationApi'
import { useDispatch } from "react-redux";
import { pushAlert } from "../redux/slices/alertSlice";





export default function NotificationScreen() {
    const dispatch = useDispatch()



    const {
        data,
        error,
        isError,
        isLoading,
    } = useGetNotificationsQuery();

    useEffect(() => {
        if (isError) {
            dispatch(
                pushAlert({
                    type: 'error',
                    message: error?.data?.message || 'Failed to fetch notifications',
                    id: Date.now().toString(),
                })
            );
        }
    }, [isError]);








    // // 🔥 API CALL USING YOUR CUSTOM HOOK
    // useEffect(() => {
    //     handleQuery({
    //         apiFunc: getNotifications,
    //         label: 'getNotifications',
    //         showError: true,
    //     });
    // }, []);





    const markAsRead = () => {
    };

    const renderItem = ({ item }) => {
        const unread = !item.isRead;

        return (
            <Pressable
                onPress={() => markAsRead(item._id)}
                style={[
                    styles.card,
                    unread && styles.unreadCard,
                ]}
            >
                {/* Left indicator */}
                {unread && <View style={styles.unreadDot} />}

                <View style={{ flex: 1 }}>
                    <Text
                        style={[
                            styles.title,
                            unread && styles.unreadTitle,
                        ]}
                    >
                        {getIcon(item.type)} {item.title}
                    </Text>

                    <Text style={styles.body}>{item.body}</Text>

                    <Text style={styles.time}>
                        {formatTime(item.createdAt)}
                    </Text>
                </View>
            </Pressable>
        );
    };

    return (
        <View style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Notifications</Text>

                <View style={styles.badge}>
                    <Text style={styles.badgeText}>
                        {data?.notifications?.filter(n => !n.isRead).length}
                    </Text>
                </View>
            </View>

            {/* List */}
            <FlatList
                data={data?.notifications}
                keyExtractor={item => item._id}
                renderItem={renderItem}
                contentContainerStyle={{ paddingBottom: 20 }}
                showsVerticalScrollIndicator={false}
            />
        </View>
    );
}

/* ---------------- HELPERS ---------------- */

function getIcon(type) {
    switch (type) {
        case "CONNECTION_REQUEST":
            return "👨‍👩‍👧";
        case "LOCATION_SAFE":
            return "📍";
        case "REPORT":
            return "📊";
        default:
            return "🔔";
    }
}

function formatTime() {
    const diff =
        (Date.now() - new Date(Date.now()).getTime()) / 60000;

    if (diff < 5) return "Just now";
    if (diff < 60) return `${Math.floor(diff)} min ago`;
    if (diff < 1440)
        return `${Math.floor(diff / 60)} hours ago`;

    return "Yesterday";
}

/* ---------------- STYLES ---------------- */

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F8FAFC",
        paddingHorizontal: 16,
    },

    header: {
        flexDirection: "row",
        alignItems: "center",
        marginVertical: 20,
    },

    headerTitle: {
        fontSize: 22,
        fontWeight: "700",
        color: "#0F172A",
        flex: 1,
    },

    badge: {
        backgroundColor: "#2563EB",
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 12,
    },

    badgeText: {
        color: "#fff",
        fontWeight: "600",
    },

    card: {
        flexDirection: "row",
        backgroundColor: "#FFFFFF",
        padding: 16,
        borderRadius: 16,
        marginBottom: 14,
        shadowColor: "#000",
        shadowOpacity: 0.06,
        shadowRadius: 10,
        elevation: 3,
    },

    unreadCard: {
        backgroundColor: "#EFF6FF",
    },

    unreadDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: "#2563EB",
        marginRight: 10,
        marginTop: 6,
    },

    title: {
        fontSize: 15,
        fontWeight: "600",
        color: "#0F172A",
    },

    unreadTitle: {
        fontWeight: "700",
    },

    body: {
        fontSize: 13,
        color: "#475569",
        marginTop: 4,
    },

    time: {
        fontSize: 11,
        color: "#9AA7AD",
        marginTop: 8,
    },
});
