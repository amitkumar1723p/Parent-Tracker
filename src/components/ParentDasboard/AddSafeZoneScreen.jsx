import React, { useState, useRef, useEffect } from "react";
import {
    View,
    Text,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    FlatList,
    Dimensions,
    Keyboard,
} from "react-native";

import MapView, { Marker, Circle } from "react-native-maps";
import Slider from "@react-native-community/slider";

import useDebounce from "../../hooks/useDebounce";
import { useLazySearchLocationQuery } from "../../redux/api/locationApi";

const { height } = Dimensions.get("window");

export default function AddSafeZoneScreen() {

    const mapRef = useRef(null);

    const [search, setSearch] = useState("");
    const debouncedSearch = useDebounce(search, 600);

    const [results, setResults] = useState([]);

    const [zoneName, setZoneName] = useState("");
    const [radius, setRadius] = useState(1000);

    const [location, setLocation] = useState({
        latitude: 28.4595,
        longitude: 77.0266,
    });

    const [triggerSearch] = useLazySearchLocationQuery();

    // SEARCH EFFECT
    useEffect(() => {

        if (debouncedSearch.length < 3) {
            setResults([]);
            return;
        }

        const fetchLocation = async () => {

            try {
                console.log("Api Call Start ....")
                const res = await triggerSearch(debouncedSearch).unwrap();
                console.log(res, 'res')

                console.log('Api Call  End .....')
                setResults(res);

            } catch (err) {
                console.log("Search error", err);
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
            longitude: lng,
        });

        mapRef.current?.animateToRegion({
            latitude: lat,
            longitude: lng,
            latitudeDelta: 0.02,
            longitudeDelta: 0.02,
        });

        setResults([]);
        Keyboard.dismiss();
    };


    // MAP TAP
    const onMapPress = (e) => {

        const { latitude, longitude } = e.nativeEvent.coordinate;

        setLocation({
            latitude,
            longitude,
        });

    };


    return (

        <View style={styles.container}>

            {/* HEADER */}

            <View style={styles.header}>

                <Text style={styles.title}>
                    Add Safe Zone
                </Text>

                <Text style={styles.subtitle}>
                    Search location or tap map
                </Text>

            </View>



            {/* SEARCH */}

            <View style={styles.searchContainer}>

                <TextInput
                    placeholder="Search city / pincode / sector"
                    value={search}
                    onChangeText={setSearch}
                    style={styles.searchInput}
                />

                {results?.length > 0 && (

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
                        longitudeDelta: 0.01,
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



            {/* RADIUS */}

            <View style={styles.radiusCard}>

                <Text style={styles.sectionTitle}>
                    Safe Zone Radius
                </Text>

                <Text style={styles.radiusValue}>
                    {(radius / 1000).toFixed(1)} km
                </Text>

                <Slider
                    minimumValue={500}
                    maximumValue={100000}
                    step={500}
                    value={radius}
                    onValueChange={(value) => setRadius(value)}
                    minimumTrackTintColor="#007BFF"
                    maximumTrackTintColor="#ddd"
                />

            </View>



            {/* ZONE NAME */}

            <View style={styles.inputCard}>

                <Text style={styles.sectionTitle}>
                    Zone Name
                </Text>

                <TextInput
                    placeholder="Example: Home / Office"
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
        backgroundColor: "#F9FAFB"
    },

    header: {
        padding: 16
    },

    title: {
        fontSize: 20,
        fontWeight: "700"
    },

    subtitle: {
        marginTop: 4,
        color: "#666"
    },

    searchContainer: {
        paddingHorizontal: 16
    },

    searchInput: {
        borderWidth: 1,
        borderColor: "#ddd",
        borderRadius: 10,
        height: 45,
        paddingHorizontal: 10
    },

    resultBox: {
        backgroundColor: "#fff",
        borderRadius: 10,
        marginTop: 4,
        maxHeight: 200
    },

    resultItem: {
        padding: 12,
        borderBottomWidth: 1,
        borderColor: "#eee"
    },

    resultText: {
        fontSize: 13
    },

    mapWrapper: {
        height: height * 0.38,
        marginHorizontal: 16,
        marginTop: 10,
        borderRadius: 16,
        overflow: "hidden"
    },

    map: {
        flex: 1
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
        fontWeight: "600"
    },

    radiusValue: {
        marginTop: 6,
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

