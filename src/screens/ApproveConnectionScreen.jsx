import React from "react";
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ActivityIndicator,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import MaterialIcons from "react-native-vector-icons/MaterialIcons";
import Feather from "react-native-vector-icons/Feather";
import useHandleMutation from "../hooks/useHandleMutation";

// ✅ ADD THIS
import {
    useApproveConnectionMutation,
    useRejectConnectionMutation,
} from "../redux/api/ParentApi";

const ApproveConnectionScreen = ({ route }) => {
    const request = route?.params; // 👈 request data
    console.log(request, "request")
    // ✅ SAME EnterEmail style
    const { handleMutation, Loading } = useHandleMutation();

    // ✅ RTK Mutations
    const [approveConnection] = useApproveConnectionMutation();
    const [rejectConnection] = useRejectConnectionMutation();

    return (
        <View style={styles.container}>
            {/* Header */}
            <Text style={styles.title}>Connection Request Hello</Text>
            <Text style={styles.subtitle}>
                A child wants to connect with your SafeTracker account
            </Text>

            {/* Child Card */}
            <View style={styles.card}>
                <View style={styles.avatar}>
                    <MaterialIcons name="child-care" size={40} color="#007BFF" />
                </View>

                <Text style={styles.childName}>{request?.child?.name || "AMIT"}</Text>
                <Text style={styles.childMeta}>
                    Age: {request?.child?.age || 3} years
                </Text>
            </View>

            {/* Request Info */}
            <View style={styles.infoBox}>
                <Feather name="shield" size={18} color="#00A676" />
                <Text style={styles.infoText}>
                    By approving, you allow this child to be connected under your parental
                    control. You can manage permissions anytime.
                </Text>
            </View>

            {/* Actions */}
            <View style={styles.actionRow}>
                {/* Reject */}
                <TouchableOpacity
                    disabled={Loading}
                    style={[styles.actionBtn, styles.rejectBtn, Loading && { opacity: 0.6 }]}
                    onPress={async () => {
                        console.log(request, "request")

                        await handleMutation({
                            apiFunc: rejectConnection,
                            params: { childId: request?.childId },
                            label: "rejectConnectionLoading",
                            customSuccessMsg: "Request rejected",
                        });
                    }}
                >
                    <Text style={styles.rejectText}>
                        {Loading ? "Please wait..." : "Reject"}
                    </Text>
                </TouchableOpacity>

                {/* Approve */}
                <TouchableOpacity
                    disabled={Loading}
                    onPress={async () => {

                        console.log(request, "request")
                        await handleMutation({
                            apiFunc: approveConnection,
                            params: { childId: request?.childId },
                            label: "approveConnectionLoading",
                            customSuccessMsg: "Child connected successfully",
                        });
                    }}
                    activeOpacity={0.7}
                >
                    <LinearGradient
                        colors={["#00C851", "#007E33"]}
                        style={[styles.approveBtn, Loading && { opacity: 0.6 }]}
                    >
                        {Loading ? (
                            <ActivityIndicator color="#fff" />
                        ) : (
                            <Text style={styles.approveText}>Approve</Text>
                        )}
                    </LinearGradient>
                </TouchableOpacity>
            </View>
        </View>
    );
};

export default ApproveConnectionScreen;


const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F9FAFB",
        padding: 20,
    },
    title: {
        fontSize: 20,
        fontFamily: "Roboto-Bold",
        color: "#111",
    },
    subtitle: {
        fontSize: 13,
        color: "#555",
        marginTop: 6,
    },
    card: {
        backgroundColor: "#fff",
        borderRadius: 16,
        alignItems: "center",
        padding: 20,
        marginTop: 24,
        elevation: 3,
    },
    avatar: {
        width: 70,
        height: 70,
        borderRadius: 20,
        backgroundColor: "#EEF5FF",
        justifyContent: "center",
        alignItems: "center",
    },
    childName: {
        fontSize: 16,
        marginTop: 12,
        fontFamily: "Roboto-SemiBold",
        color: "#111",
    },
    childMeta: {
        fontSize: 13,
        color: "#777",
        marginTop: 4,
    },
    infoBox: {
        flexDirection: "row",
        backgroundColor: "#EFFFF7",
        padding: 14,
        borderRadius: 12,
        marginTop: 20,
    },
    infoText: {
        marginLeft: 10,
        fontSize: 12,
        color: "#065F46",
        flex: 1,
        lineHeight: 16,
    },
    actionRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginTop: 30,
    },
    actionBtn: {
        flex: 1,
        paddingVertical: 14,
        borderRadius: 25,
        alignItems: "center",
    },
    rejectBtn: {
        backgroundColor: "#FDECEC",
        marginRight: 10,
    },
    rejectText: {
        color: "#D32F2F",
        fontFamily: "Roboto-SemiBold",
    },
    approveBtn: {
        paddingVertical: 14,
        borderRadius: 25,
        paddingHorizontal: 30,
    },
    approveText: {
        color: "#fff",
        fontFamily: "Roboto-SemiBold",
    },
});

