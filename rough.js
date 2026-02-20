import React, { useEffect, useMemo, useRef, useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    Image,
    TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import MapView, { Marker, Polyline } from "react-native-maps";
import Geolocation from "react-native-geolocation-service";

import Feather from "react-native-vector-icons/Feather";
import Ionicons from "react-native-vector-icons/Ionicons";

import { useGetParentChildrenQuery } from "../redux/api/childApi";
import { useParentChildrenLive } from "../hooks/useParentChildrenLive";

export default function ParentDashboardScreen() {

    /* ------------------------------------------------ */
    /* 🔥 1️⃣ Fetch children from API (initial load) */
    /* ------------------------------------------------ */

    const { data, isLoading } = useGetParentChildrenQuery();

    // memo so unnecessary re-render na ho
    const initialChildren = useMemo(
        () => data?.children || [],
        [data?.children]
    );

    const parentId = data?.parentId || "";

    /* ------------------------------------------------ */
    /* 🔥 2️⃣ Live Socket Hook (Real-time updates) */
    /* ------------------------------------------------ */

    const { childrenList } = useParentChildrenLive({
        parentId,
        initialChildren,
    });

    /* ------------------------------------------------ */
    /* 🔥 3️⃣ Parent Current GPS Location */
    /* ------------------------------------------------ */

    const [parentLocation, setParentLocation] = useState(null);

    useEffect(() => {
        Geolocation.getCurrentPosition(
            (pos) => {
                setParentLocation({
                    lat: pos.coords.latitude,
                    lng: pos.coords.longitude,
                });
            },
            (err) => console.log("Parent GPS error:", err),
            { enableHighAccuracy: true }
        );
    }, []);

    /* ------------------------------------------------ */
    /* 🔥 4️⃣ Distance Calculation (Haversine Formula) */
    /* ------------------------------------------------ */

    function calculateDistance(lat1, lon1, lat2, lon2) {
        const R = 6371; // Earth radius in KM
        const dLat = ((lat2 - lat1) * Math.PI) / 180;
        const dLon = ((lon2 - lon1) * Math.PI) / 180;

        const a =
            Math.sin(dLat / 2) ** 2 +
            Math.cos((lat1 * Math.PI) / 180) *
            Math.cos((lat2 * Math.PI) / 180) *
            Math.sin(dLon / 2) ** 2;

        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        return (R * c).toFixed(2);
    }

    /* ------------------------------------------------ */
    /* 🔥 5️⃣ Auto Map Center */
    /* ------------------------------------------------ */

    const mapRegion = useMemo(() => {
        if (childrenList.length > 0 && childrenList[0]?.coordinates) {
            return {
                latitude: childrenList[0].coordinates.lat,
                longitude: childrenList[0].coordinates.lng,
                latitudeDelta: 0.05,
                longitudeDelta: 0.05,
            };
        }

        return {
            latitude: 28.4595, // default Gurgaon
            longitude: 77.0266,
            latitudeDelta: 0.05,
            longitudeDelta: 0.05,
        };
    }, [childrenList]);

    /* ------------------------------------------------ */
    /* 🔥 UI START */
    /* ------------------------------------------------ */

    return (
        <SafeAreaView style={styles.safe}>
            <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>

                {/* ================= MAP SECTION ================= */}

                <View style={styles.card}>
                    <Text style={styles.cardTitle}>Live Locations</Text>

                    <MapView style={styles.map} initialRegion={mapRegion}>

                        {/* 🔵 Parent Marker */}
                        {parentLocation && (
                            <Marker
                                coordinate={{
                                    latitude: parentLocation.lat,
                                    longitude: parentLocation.lng,
                                }}
                                title="You"
                                pinColor="blue"
                            />
                        )}

                        {/* 🔴 Child Markers */}
                        {childrenList.map((child) => {
                            if (!child.coordinates) return null;

                            return (
                                <Marker
                                    key={child._id}
                                    coordinate={{
                                        latitude: child.coordinates.lat,
                                        longitude: child.coordinates.lng,
                                    }}
                                    title={child.name}
                                    description={child.movementStatus}
                                />
                            );
                        })}

                        {/* 🔥 Parent → Child Polyline */}
                        {parentLocation &&
                            childrenList.map((child) => {
                                if (!child.coordinates) return null;

                                return (
                                    <Polyline
                                        key={"line-" + child._id}
                                        coordinates={[
                                            {
                                                latitude: parentLocation.lat,
                                                longitude: parentLocation.lng,
                                            },
                                            {
                                                latitude: child.coordinates.lat,
                                                longitude: child.coordinates.lng,
                                            },
                                        ]}
                                        strokeWidth={2}
                                        strokeColor="#007BFF"
                                    />
                                );
                            })}
                    </MapView>
                </View>

                {/* ================= CHILD LIST ================= */}

                <View style={styles.card}>
                    <Text style={styles.cardTitle}>Children</Text>

                    {isLoading ? (
                        <Text>Loading...</Text>
                    ) : childrenList.length === 0 ? (
                        <Text>No children connected</Text>
                    ) : (
                        childrenList.map((child, index) => {

                            let distanceFromParent = null;

                            if (parentLocation && child.coordinates) {
                                distanceFromParent = calculateDistance(
                                    parentLocation.lat,
                                    parentLocation.lng,
                                    child.coordinates.lat,
                                    child.coordinates.lng
                                );
                            }

                            return (
                                <View key={child._id} style={styles.childRow}>
                                    <Text style={styles.childName}>{child.name}</Text>

                                    {/* 🔥 Distance from Parent */}
                                    {distanceFromParent && (
                                        <Text style={styles.distanceText}>
                                            {distanceFromParent} KM from you
                                        </Text>
                                    )}

                                    {/* 🔥 Child ↔ Child Distance */}
                                    {childrenList.length > 1 &&
                                        index === 0 &&
                                        childrenList[1]?.coordinates &&
                                        child.coordinates && (
                                            <Text style={styles.distanceText}>
                                                {calculateDistance(
                                                    child.coordinates.lat,
                                                    child.coordinates.lng,
                                                    childrenList[1].coordinates.lat,
                                                    childrenList[1].coordinates.lng
                                                )}{" "}
                                                KM from {childrenList[1].name}
                                            </Text>
                                        )}
                                </View>
                            );
                        })
                    )}
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

/* ------------------------------------------------ */
/* 🎨 STYLES */
/* ------------------------------------------------ */

const styles = StyleSheet.create({
    safe: { flex: 1, backgroundColor: "#F9FAFB" },

    card: {
        backgroundColor: "#fff",
        margin: 16,
        padding: 16,
        borderRadius: 14,
        elevation: 3,
    },

    cardTitle: {
        fontSize: 16,
        fontWeight: "700",
        marginBottom: 12,
    },

    map: {
        width: "100%",
        height: 260,
        borderRadius: 12,
    },

    childRow: {
        marginTop: 14,
    },

    childName: {
        fontSize: 15,
        fontWeight: "600",
    },

    distanceText: {
        fontSize: 13,
        color: "#007BFF",
        marginTop: 4,
    },
});
