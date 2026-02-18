import Config from "react-native-config";
export const ENV = {
    BASE_URL: Config.BASE_URL,
};

// 👇 ADD THIS
if (__DEV__) {
    console.log("🌍 ENV BASE_URL => ", Config.BASE_URL);
    console.log("🔌 ENV SOCKET_URL => ", Config.SOCKET_URL);
}
