import React from "react";
import { View, TouchableOpacity, StyleSheet } from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import ParentLiveMap from "./ParentLiveMap";

const ParentFullMapScreen = ({ route }) => {
    const navigation = useNavigation();

    // 🔥 Receive data from previous screen
    const { childrenList, safeZones, parentLocation } = route.params || {};

    return (
        <SafeAreaView style={styles.container}>

            {/* 🔙 Close Button */}
            <TouchableOpacity
                style={styles.closeBtn}
                onPress={() => navigation.goBack()}
            >
                <Ionicons name="arrow-back" size={24} color="#000" />
            </TouchableOpacity>

            {/* 🗺 Full Screen Map */}
            <ParentLiveMap
                childrenList={childrenList}
                safeZones={safeZones}
                parentLocation={parentLocation}
                FullMap={true}
            />

        </SafeAreaView>
    );
};

export default ParentFullMapScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#fff",
    },
    closeBtn: {
        position: "absolute",
        top: 15,
        left: 15,
        zIndex: 10,
        backgroundColor: "#fff",
        padding: 8,
        borderRadius: 20,
        elevation: 4,
    },
});
