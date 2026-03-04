import React from "react";
import { TouchableOpacity, Text, StyleSheet, Alert } from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { removeAuth } from "../utils/authStorage";
import { CommonActions } from "@react-navigation/native";


export default function LogoutButton() {

    const handleLogout = () => {

        Alert.alert(
            "Logout",
            "Are you sure you want to logout?",
            [
                { text: "Cancel", style: "cancel" },
                {
                    text: "Logout",
                    style: "destructive",
                    onPress: async () => {

                        await removeAuth();

                        // 🔥 Reset Navigation Stack
                        // navigationRef.dispatch(
                        //     CommonActions.reset({
                        //         index: 0,
                        //         routes: [{ name: "login-screen" }],
                        //     })
                        // );

                    },
                },
            ]
        );

    };

    return (
        <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
            <Ionicons name="log-out-outline" size={18} color="#fff" />
            <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    logoutBtn: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#FF3B30",
        paddingVertical: 10,
        paddingHorizontal: 16,
        borderRadius: 8,
    },
    logoutText: {
        color: "#fff",
        marginLeft: 6,
        fontSize: 14,
        fontFamily: "Roboto-SemiBold",
    },
});
