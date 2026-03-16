import React, { useState, useRef, useEffect } from "react";
import {
    View,
    Text,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    FlatList,
    Dimensions,
    Keyboard
} from "react-native";

import MapView, { Marker, Circle } from "react-native-maps";
import Slider from "@react-native-community/slider";
import Icon from "react-native-vector-icons/MaterialIcons";
import Voice from "@react-native-community/voice";

import useDebounce from "../../hooks/useDebounce";
import { useLazySearchLocationQuery } from "../../redux/api/locationApi";

const { height } = Dimensions.get("window");

export default function AddSafeZoneScreen() {

    const mapRef = useRef(null);

    const [search, setSearch] = useState("");
    const [results, setResults] = useState([]);

    const [zoneName, setZoneName] = useState("");
    const [radius, setRadius] = useState(1000);

    const [listening, setListening] = useState(false);

    const debouncedSearch = useDebounce(search, 600);

    const [location, setLocation] = useState({
        latitude: 28.4595,
        longitude: 77.0266
    });

    const [triggerSearch] = useLazySearchLocationQuery();


    // VOICE RESULT
    useEffect(() => {

        Voice.onSpeechResults = (event) => {
            const text = event.value[0];
            setSearch(text);
        };

        return () => {
            Voice.destroy().then(Voice.removeAllListeners);
        };

    }, []);


    // START VOICE
    const startVoice = async () => {

        try {

            setListening(true);
            await Voice.start("en-US");

        } catch (e) {
            console.log(e);
        }

    };


    // SEARCH LOCATION
    useEffect(() => {

        if (debouncedSearch.length < 3) {
            setResults([]);
            return;
        }

        const fetchLocation = async () => {

            try {

                const res = await triggerSearch(debouncedSearch).unwrap();
                setResults(res);

            } catch (err) {

                console.log(err);

            }

        };

        fetchLocation();

    }, [debouncedSearch]);


    // SELECT RESULT
    const selectLocation = (item) => {

        const lat = parseFloat(item.lat);
        const lng = parseFloat(item.lon);

        setLocation({
            latitude: lat,
            longitude: lng
        });

        mapRef.current?.animateToRegion({
            latitude: lat,
            longitude: lng,
            latitudeDelta: 0.02,
            longitudeDelta: 0.02
        });

        setResults([]);
        Keyboard.dismiss();

    };


    // MAP TAP
    const onMapPress = (e) => {

        const { latitude, longitude } = e.nativeEvent.coordinate;

        setLocation({
            latitude,
            longitude
        });

    };



    return (

        <View style={styles.container}>

            <Text style={styles.title}>
                Add Safe Zone
            </Text>


            {/* INSTRUCTION */}

            <View style={styles.infoCard}>

                <Text style={styles.infoText}>

                    Search by city, sector, landmark or pincode.
                    If your address doesn't appear, search a nearby famous place
                    and tap the map to mark your exact location.

                </Text>

            </View>


            {/* SEARCH */}

            <View style={styles.searchWrapper}>

                <Icon name="search" size={20} color="#666" />

                <TextInput
                    placeholder="Search location"
                    value={search}
                    onChangeText={setSearch}
                    style={styles.searchInput}
                />

                <TouchableOpacity onPress={startVoice}>
                    <Icon name="mic" size={22} color="#2563EB" />
                </TouchableOpacity>

            </View>


            {/* SEARCH RESULTS */}

            {results.length > 0 && (

                <FlatList
                    data={results}
                    keyboardShouldPersistTaps="handled"
                    keyExtractor={(item, index) => index.toString()}
                    style={styles.resultBox}
                    renderItem={({ item }) => (

                        <TouchableOpacity
                            style={styles.resultItem}
                            onPress={() => selectLocation(item)}
                        >

                            <Text style={styles.resultText}>
                                {item.display_name}
                            </Text>

                        </TouchableOpacity>

                    )}
                />

            )}


            {/* MAP */}

            <View style={styles.mapCard}>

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
                        strokeColor="#2563EB"
                        fillColor="rgba(37,99,235,0.2)"
                    />

                </MapView>

            </View>



            {/* RADIUS */}

            <View style={styles.card}>

                <Text style={styles.label}>
                    Safe Zone Radius
                </Text>

                <Text style={styles.radiusText}>
                    {(radius / 1000).toFixed(1)} KM
                </Text>

                <Slider
                    minimumValue={500}
                    maximumValue={5000}
                    step={100}
                    value={radius}
                    onValueChange={setRadius}
                    minimumTrackTintColor="#2563EB"
                />

            </View>



            {/* ZONE NAME */}

            <View style={styles.card}>

                <Text style={styles.label}>
                    Zone Name
                </Text>

                <TextInput
                    placeholder="Home / School / Office"
                    value={zoneName}
                    onChangeText={setZoneName}
                    style={styles.input}
                />

            </View>



            {/* SAVE */}

            <TouchableOpacity style={styles.saveBtn}>

                <Text style={styles.saveText}>
                    Save Safe Zone
                </Text>

            </TouchableOpacity>

        </View>

    );

}


const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: "#F4F6FA",
        padding: 16
    },

    title: {
        fontSize: 22,
        fontWeight: "700",
        marginBottom: 10
    },

    infoCard: {
        backgroundColor: "#E8F0FF",
        padding: 12,
        borderRadius: 12,
        marginBottom: 10
    },

    infoText: {
        fontSize: 13,
        color: "#444"
    },

    searchWrapper: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#fff",
        borderRadius: 14,
        paddingHorizontal: 12,
        height: 48,
        shadowColor: "#000",
        shadowOpacity: 0.05,
        shadowRadius: 5,
        marginBottom: 6
    },

    searchInput: {
        flex: 1,
        marginHorizontal: 10
    },

    resultBox: {
        backgroundColor: "#fff",
        borderRadius: 12,
        maxHeight: 200,
        marginBottom: 10
    },

    resultItem: {
        padding: 12,
        borderBottomWidth: 1,
        borderColor: "#eee"
    },

    resultText: {
        fontSize: 13
    },

    mapCard: {
        height: height * 0.35,
        borderRadius: 18,
        overflow: "hidden",
        marginBottom: 12
    },

    map: {
        flex: 1
    },

    card: {
        backgroundColor: "#fff",
        padding: 16,
        borderRadius: 14,
        marginBottom: 12
    },

    label: {
        fontSize: 15,
        fontWeight: "600"
    },

    radiusText: {
        marginTop: 4,
        marginBottom: 6,
        color: "#2563EB"
    },

    input: {
        borderWidth: 1,
        borderColor: "#ddd",
        borderRadius: 10,
        paddingHorizontal: 10,
        height: 45,
        marginTop: 10
    },

    saveBtn: {
        backgroundColor: "#2563EB",
        height: 55,
        borderRadius: 16,
        justifyContent: "center",
        alignItems: "center",
        marginTop: 6
    },

    saveText: {
        color: "#fff",
        fontWeight: "700",
        fontSize: 16
    }

});
