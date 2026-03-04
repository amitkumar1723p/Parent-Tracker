import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";
import { navigate, goBack } from "../navigation/NavigationService";
import MaterialIcons from "react-native-vector-icons/MaterialIcons";
import AntDesign from "react-native-vector-icons/AntDesign";
import Feather from "react-native-vector-icons/Feather";
import useHandleMutation from "../hooks/useHandleMutation";
import { useConnectToParentMutation } from '../redux/api/childApi'
import { useSelector, useDispatch } from "react-redux";
import { clearLoadingKey } from "../redux/slices/alertSlice";
import LogoutButton from '../components/LogoutButton'
export default function ConnectToParentScreen({ }) {
  const [code, setCode] = useState("");

  const { handleMutation, Loading } = useHandleMutation();
  const [connectToParent] = useConnectToParentMutation();
  const dispatch = useDispatch()

  useEffect(() => {
    return () => {
      dispatch(clearLoadingKey("connectToParentLoading"));
    }
  }, [])
  return (
    // <SafeAreaView style={styles.safe}>
    <SafeAreaView style={styles.safe} edges={['bottom', "right", "left"]} >

      {/* Top Bar */}
      <LinearGradient


        colors={['#f0fdf4', '#eff6ff']} // from-green-50 → to-blue-50
        start={{ x: 0, y: 0 }}          // top-left
        end={{ x: 1, y: 1 }}            // bottom-right
        style={{ flex: 1, alignItems: 'center', justifyContent: "center" }}
      >







        <ScrollView
          contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 30 }}
          showsVerticalScrollIndicator={false}
        >
          {/* Illustration */}
          <View style={styles.illustration}>
            <LinearGradient
              colors={["#e9fbffff", "#ecffefff"]}
              style={styles.illustrationCircle}
            >
              <MaterialIcons name="family-restroom" size={50} color="#00A676" />
            </LinearGradient>
          </View>
          <LogoutButton />
          {/* Heading */}
          <Text style={styles.heading}>Connect to Your Parent</Text>
          <Text style={styles.subheading}>
            Enter the invite code or scan the QR code shared by your parent to
            connect safely
          </Text>



          {/* Invite Code Card */}
          <View style={styles.card}>
            <Text style={styles.cardLabel}>Parent's Invite Code</Text>
            <TextInput
              value={code}
              onChangeText={setCode}
              placeholder="Enter 6-digit code"
              placeholderTextColor="#999"
              style={styles.input}
              keyboardType="default"
              maxLength={9}
            />
            <Text style={styles.inputHint}>
              Ask your parent to share their invite code with you
            </Text>

            <TouchableOpacity activeOpacity={0.9} style={{ marginTop: 14 }} onPress={async () => {

              let res = await handleMutation({
                apiFunc: connectToParent,
                params: { inviteCode: code?.trim()?.toUpperCase() },
              });

            }}>
              <LinearGradient
                colors={["#007BFF", "#00C851"]}
                style={[styles.connectBtn, (Loading) && { opacity: 0.6 }]}
              >
                {Loading ? (
                  <ActivityIndicator size="small" color="#fff" />
                ) : (
                  <Text style={styles.connectText}>Connect Now</Text>
                )}

              </LinearGradient>
            </TouchableOpacity>
          </View>

          {/* Divider */}
          <View style={styles.dividerWrap}>
            <View style={styles.divider} />
            <Text style={styles.dividerText}>OR</Text>
            <View style={styles.divider} />
          </View>

          {/* QR Code Card */}
          <View style={styles.card}>
            <View style={styles.qrIconWrap}>
              <AntDesign name="qrcode" size={28} color="#4A90FF" />
            </View>
            <Text style={styles.cardTitle}>Scan QR Code</Text>
            <Text style={styles.cardDesc}>
              Use your camera to scan the QR code from your parent's SafeTracker
              app
            </Text>

            <TouchableOpacity
              activeOpacity={0.9}
              style={{ marginTop: 14, alignSelf: "center" }}
              onPress={() => {
                navigate('child-dashboard')
              }}
            >
              <View style={styles.qrBtn}>
                <Feather name="camera" size={18} color="#222" />
                <Text style={styles.qrBtnText}>Open Camera Scanner</Text>
              </View>
            </TouchableOpacity>
          </View>

          {/* Help Section */}
          <View style={styles.helpBox}>
            {/* <MaterialIcons name="info-outline" size={16} color="#007BFF" /> */}
            <View style={{ marginLeft: 8, flex: 1 }}>
              <Text style={styles.helpTitle}>Need Help?</Text>
              <Text style={styles.helpText}>
                Ask your parent to open SafeTracker, go to "Add Child", and show
                you the invite code or QR code on their screen.
              </Text>
            </View>
          </View>
        </ScrollView>

      </LinearGradient>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, },

  /* Top Bar */
  // topBar: {
  //   flexDirection: "row",
  //   alignItems: "center",
  //   paddingHorizontal: 16,
  //   paddingVertical: 14,
  //   borderBottomWidth: 1,
  //   borderBottomColor: "#eee",
  // },
  // topTitle: { flex: 1, fontSize: 16, fontWeight: "600", color: "#111" },
  // topIcons: { flexDirection: "row" },
  // iconBtn: { marginLeft: 14 },

  /* Illustration */
  illustration: { alignItems: "center", marginTop: 40 },
  illustrationCircle: {
    width: 90,
    height: 90,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    boxShadow: '1'
  },

  /* Headings */
  heading: {
    marginTop: 18,
    fontSize: 18,

    fontFamily: "Roboto-Bold",
    textAlign: "center",
    color: "#111",
  },
  subheading: {
    marginTop: 6,
    fontSize: 13,
    fontFamily: "Roboto-Regular",
    textAlign: "center",
    color: "#555",
    lineHeight: 18,
    paddingHorizontal: 20,
  },

  /* Cards */
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    marginTop: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  cardLabel: { fontSize: 13, color: "#333", marginBottom: 8, fontFamily: "Roboto-Regular" },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 12,
    fontSize: 14,
    color: "#111",
    fontFamily: "Roboto-Regular"
  },
  inputHint: { fontSize: 11, color: "#777", marginTop: 6, fontFamily: "Roboto-Regular" },
  connectBtn: {
    borderRadius: 25,
    paddingVertical: 13,
    alignItems: "center",
  },
  connectText: { color: "#fff", fontSize: 15, fontFamily: "Roboto-SemiBold" },

  /* Divider */
  dividerWrap: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 28,
    marginBottom: 10,
  },
  divider: { flex: 1, height: 1, backgroundColor: "#eee" },
  dividerText: { marginHorizontal: 10, fontSize: 12, color: "#888", fontFamily: "Roboto-Regular" },

  /* QR Section */
  qrIconWrap: {
    alignSelf: "center",
    width: 50,
    height: 50,
    borderRadius: 14,
    backgroundColor: "#f0f6ff",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  cardTitle: {
    fontSize: 15,
    // fontWeight: "600",
    color: "#111",
    textAlign: "center",
    fontFamily: "Roboto-SemiBold"


  },
  cardDesc: {
    marginTop: 6,
    fontSize: 13,
    color: "#555",
    textAlign: "center",
    lineHeight: 18,
    fontFamily: "Roboto-Regular"
  },
  qrBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F4F7FA",
    borderRadius: 22,
    paddingHorizontal: 18,
    paddingVertical: 10,
  },
  qrBtnText: {
    marginLeft: 8, fontSize: 13,

    // fontWeight: "600",

    color: "#111", fontFamily: "Roboto-SemiBold"
  },

  /* Help */
  helpBox: {
    flexDirection: "row",
    marginTop: 20,
    backgroundColor: "#f3f8ff",
    borderRadius: 12,
    padding: 12,
  },
  helpTitle: {
    fontSize: 13,
    //  fontWeight: "700",
    color: "#007BFF", fontFamily: "Roboto-Bold"
  },
  helpText: { fontSize: 12, color: "#444", marginTop: 2, lineHeight: 17, fontFamily: "Roboto-Regular" },
});
