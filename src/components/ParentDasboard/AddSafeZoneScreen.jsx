// import React, { useState, useRef } from "react";
// import {
//     View,
//     Text,
//     StyleSheet,
//     TextInput,
//     TouchableOpacity,
//     Dimensions
// } from "react-native";

// import MapView, { Marker, Circle } from "react-native-maps";
// import Slider from "@react-native-community/slider";
// import { GooglePlacesAutocomplete } from "react-native-google-places-autocomplete";

// const { height } = Dimensions.get("window");

// export default function AddSafeZoneScreen() {

//     const mapRef = useRef(null);

//     const [zoneName, setZoneName] = useState("");
//     const [radius, setRadius] = useState(1000);

//     const [location, setLocation] = useState({
//         latitude: 28.4595,
//         longitude: 77.0266,
//     });

//     const onMapPress = (e) => {
//         const { latitude, longitude } = e.nativeEvent.coordinate;

//         setLocation({
//             latitude,
//             longitude
//         });
//     };

//     return (
//         <View style={styles.container}>

//             {/* HEADER */}
//             <View style={styles.header}>
//                 <Text style={styles.title}>Add Safe Zone</Text>
//                 <Text style={styles.subtitle}>
//                     Create a safe area for your child. You will receive alerts
//                     when your child enters or leaves this zone.
//                 </Text>
//             </View>

//             {/* SEARCH */}
//             <View style={styles.searchContainer}>
//                 <GooglePlacesAutocomplete
//                     placeholder="Search location"
//                     fetchDetails
//                     onPress={(data, details = null) => {
//                         console.log(data, "data=============================")

//                         const lat = details.geometry.location.lat;
//                         const lng = details.geometry.location.lng;

//                         setLocation({
//                             latitude: lat,
//                             longitude: lng
//                         });

//                         mapRef.current.animateToRegion({
//                             latitude: lat,
//                             longitude: lng,
//                             latitudeDelta: 0.01,
//                             longitudeDelta: 0.01
//                         });

//                     }}
//                     query={{
//                         key: "AIzaSyBZ9oLLrUjP-P4qrUWRwetcbfN1us4ACyo",
//                         language: "en"
//                     }}
//                     styles={{
//                         textInput: styles.searchInput
//                     }}
//                 />
//             </View>

//             {/* MAP */}
//             <View style={styles.mapWrapper}>
//                 <MapView
//                     ref={mapRef}
//                     style={styles.map}
//                     onPress={onMapPress}
//                     initialRegion={{
//                         latitude: location.latitude,
//                         longitude: location.longitude,
//                         latitudeDelta: 0.01,
//                         longitudeDelta: 0.01
//                     }}
//                 >

//                     <Marker coordinate={location} />

//                     <Circle
//                         center={location}
//                         radius={radius}
//                         strokeWidth={2}
//                         strokeColor="#007BFF"
//                         fillColor="rgba(0,123,255,0.25)"
//                     />

//                 </MapView>
//             </View>

//             {/* RADIUS */}
//             <View style={styles.radiusCard}>
//                 <Text style={styles.sectionTitle}>
//                     Safe Zone Radius
//                 </Text>

//                 <Text style={styles.radiusValue}>
//                     {(radius / 1000).toFixed(1)} km
//                 </Text>

//                 <Slider
//                     minimumValue={500}
//                     maximumValue={5000}
//                     value={radius}
//                     step={100}
//                     onValueChange={(value) => setRadius(value)}
//                     minimumTrackTintColor="#007BFF"
//                     maximumTrackTintColor="#ddd"
//                 />

//             </View>

//             {/* ZONE NAME */}
//             <View style={styles.inputCard}>
//                 <Text style={styles.sectionTitle}>Zone Name</Text>

//                 <TextInput
//                     placeholder="Example: School / Home"
//                     value={zoneName}
//                     onChangeText={setZoneName}
//                     style={styles.input}
//                 />
//             </View>

//             {/* SAVE */}
//             <TouchableOpacity style={styles.saveBtn}>
//                 <Text style={styles.saveText}>
//                     Save Safe Zone
//                 </Text>
//             </TouchableOpacity>

//         </View>
//     );
// }

// const styles = StyleSheet.create({

//     container: {
//         flex: 1,
//         backgroundColor: "#F9FAFB"
//     },

//     header: {
//         padding: 16
//     },

//     title: {
//         fontSize: 20,
//         fontWeight: "700",
//         color: "#111"
//     },

//     subtitle: {
//         marginTop: 6,
//         color: "#666",
//         fontSize: 13
//     },

//     searchContainer: {
//         paddingHorizontal: 16,
//         marginBottom: 10
//     },

//     searchInput: {
//         borderRadius: 10,
//         borderWidth: 1,
//         borderColor: "#ddd",
//         height: 45
//     },

//     mapWrapper: {
//         height: height * 0.35,
//         marginHorizontal: 16,
//         borderRadius: 16,
//         overflow: "hidden"
//     },

//     map: {
//         flex: 1
//     },

//     radiusCard: {
//         marginTop: 16,
//         backgroundColor: "#fff",
//         marginHorizontal: 16,
//         padding: 16,
//         borderRadius: 14
//     },

//     sectionTitle: {
//         fontSize: 15,
//         fontWeight: "600",
//         color: "#111"
//     },

//     radiusValue: {
//         marginTop: 6,
//         fontSize: 14,
//         color: "#007BFF"
//     },

//     inputCard: {
//         marginTop: 16,
//         backgroundColor: "#fff",
//         marginHorizontal: 16,
//         padding: 16,
//         borderRadius: 14
//     },

//     input: {
//         borderWidth: 1,
//         borderColor: "#ddd",
//         marginTop: 10,
//         borderRadius: 10,
//         paddingHorizontal: 10,
//         height: 45
//     },

//     saveBtn: {
//         marginTop: 20,
//         marginHorizontal: 16,
//         backgroundColor: "#007BFF",
//         padding: 16,
//         borderRadius: 12,
//         alignItems: "center"
//     },

//     saveText: {
//         color: "#fff",
//         fontWeight: "700"
//     }

// });


import React, { useState, useRef } from "react";
import {
    View,
    Text,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    Dimensions
} from "react-native";

import MapView, { Marker, Circle } from "react-native-maps";
import Slider from "@react-native-community/slider";

const { height } = Dimensions.get("window");

export default function AddSafeZoneScreen() {

    const mapRef = useRef(null);

    const [zoneName, setZoneName] = useState("");
    const [radius, setRadius] = useState(1000);

    const [location, setLocation] = useState({
        latitude: 28.4595,
        longitude: 77.0266
    });

    const onMapPress = (e) => {
        const { latitude, longitude } = e.nativeEvent.coordinate;

        setLocation({
            latitude,
            longitude
        });
    };

    const setQuickRadius = (value) => {
        setRadius(value);
    };

    return (
        <View style={styles.container}>

            {/* HEADER */}
            <View style={styles.header}>
                <Text style={styles.title}>Add Safe Zone</Text>
                <Text style={styles.subtitle}>
                    Tap on the map to choose the safe area for your child
                </Text>
            </View>

            {/* MAP */}
            <View style={styles.mapWrapper}>
                <MapView
                    ref={mapRef}
                    style={styles.map}
                    onPress={onMapPress}
                    initialRegion={{
                        latitude: location.latitude,
                        longitude: location.longitude,
                        latitudeDelta: 0.01,
                        longitudeDelta: 0.01
                    }}
                >

                    <Marker
                        coordinate={location}
                        draggable
                        onDragEnd={(e) => {
                            const { latitude, longitude } = e.nativeEvent.coordinate;
                            setLocation({ latitude, longitude });
                        }}
                    />

                    <Circle
                        center={location}
                        radius={radius}
                        strokeWidth={2}
                        strokeColor="#007BFF"
                        fillColor="rgba(0,123,255,0.25)"
                    />

                </MapView>
            </View>

            {/* QUICK RADIUS */}
            <View style={styles.quickRadius}>

                <TouchableOpacity
                    style={styles.radiusChip}
                    onPress={() => setQuickRadius(500)}
                >
                    <Text style={styles.chipText}>500m</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.radiusChip}
                    onPress={() => setQuickRadius(1000)}
                >
                    <Text style={styles.chipText}>1 km</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.radiusChip}
                    onPress={() => setQuickRadius(2000)}
                >
                    <Text style={styles.chipText}>2 km</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.radiusChip}
                    onPress={() => setQuickRadius(3000)}
                >
                    <Text style={styles.chipText}>3 km</Text>
                </TouchableOpacity>

            </View>

            {/* RADIUS SLIDER */}
            <View style={styles.radiusCard}>

                <Text style={styles.sectionTitle}>Custom Radius</Text>

                <Text style={styles.radiusValue}>
                    {(radius / 1000).toFixed(1)} km
                </Text>

                <Slider
                    minimumValue={500}
                    maximumValue={5000}
                    step={100}
                    value={radius}
                    onValueChange={(value) => setRadius(value)}
                    minimumTrackTintColor="#007BFF"
                    maximumTrackTintColor="#ddd"
                />

            </View>

            {/* ZONE NAME */}
            <View style={styles.inputCard}>

                <Text style={styles.sectionTitle}>Zone Name</Text>

                <TextInput
                    placeholder="Example: School / Home"
                    value={zoneName}
                    onChangeText={setZoneName}
                    style={styles.input}
                />

            </View>

            {/* SAVE BUTTON */}
            <TouchableOpacity style={styles.saveBtn}>
                <Text style={styles.saveText}>Save Safe Zone</Text>
            </TouchableOpacity>

        </View>
    );
}

const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: "#F9FAFB"
    },

    header: {
        padding: 16
    },

    title: {
        fontSize: 20,
        fontWeight: "700",
        color: "#111"
    },

    subtitle: {
        marginTop: 6,
        color: "#666",
        fontSize: 13
    },

    mapWrapper: {
        height: height * 0.38,
        marginHorizontal: 16,
        borderRadius: 16,
        overflow: "hidden"
    },

    map: {
        flex: 1
    },

    quickRadius: {
        flexDirection: "row",
        justifyContent: "space-around",
        marginTop: 14
    },

    radiusChip: {
        backgroundColor: "#E8F1FF",
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20
    },

    chipText: {
        color: "#007BFF",
        fontWeight: "600"
    },

    radiusCard: {
        marginTop: 16,
        backgroundColor: "#fff",
        marginHorizontal: 16,
        padding: 16,
        borderRadius: 14
    },

    sectionTitle: {
        fontSize: 15,
        fontWeight: "600",
        color: "#111"
    },

    radiusValue: {
        marginTop: 6,
        fontSize: 14,
        color: "#007BFF"
    },

    inputCard: {
        marginTop: 16,
        backgroundColor: "#fff",
        marginHorizontal: 16,
        padding: 16,
        borderRadius: 14
    },

    input: {
        borderWidth: 1,
        borderColor: "#ddd",
        marginTop: 10,
        borderRadius: 10,
        paddingHorizontal: 10,
        height: 45
    },

    saveBtn: {
        marginTop: 20,
        marginHorizontal: 16,
        backgroundColor: "#007BFF",
        padding: 16,
        borderRadius: 12,
        alignItems: "center"
    },

    saveText: {
        color: "#fff",
        fontWeight: "700"
    }

});
