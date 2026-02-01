import React from "react";
import { View, Text, Dimensions, TouchableOpacity } from "react-native";
import Animated, {
    useSharedValue,
    useAnimatedScrollHandler,
    useAnimatedStyle,
    interpolate,
    Extrapolate,
} from "react-native-reanimated";

const { width } = Dimensions.get("window");

const ITEM_SIZE = 60;
const ARC_HEIGHT = 70;
const SPACING = 12;

//////////////////////////////////////////////////////
// ✅ SINGLE ITEM COMPONENT (hooks allowed here only)
//////////////////////////////////////////////////////
const ArcItem = ({ item, index, scrollX, navigation }) => {
    const animatedStyle = useAnimatedStyle(() => {
        const center = index * (ITEM_SIZE + SPACING);

        const distance = scrollX.value - center;

        const translateY = interpolate(
            distance,
            [-ITEM_SIZE, 0, ITEM_SIZE],
            [0, -ARC_HEIGHT, 0],
            Extrapolate.CLAMP
        );

        const scale = interpolate(
            distance,
            [-ITEM_SIZE, 0, ITEM_SIZE],
            [0.85, 1.25, 0.85],
            Extrapolate.CLAMP
        );

        return {
            transform: [{ translateY }, { scale }],
        };
    });

    return (
        <Animated.View style={[animatedStyle]}>
            <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => navigation?.navigate(item)}
                style={{
                    width: ITEM_SIZE,
                    height: ITEM_SIZE,
                    borderRadius: ITEM_SIZE / 2,
                    backgroundColor: "#2563EB",
                    justifyContent: "center",
                    alignItems: "center",
                    marginHorizontal: SPACING / 2,
                }}
            >
                {/* text only (no icons) */}
                <Text style={{ color: "#fff", fontSize: 12, fontWeight: "bold" }}>
                    {item[0]}
                </Text>
            </TouchableOpacity>
        </Animated.View>
    );
};

//////////////////////////////////////////////////////
// ✅ MAIN CAROUSEL COMPONENT
//////////////////////////////////////////////////////
export default function ArcCarousel({ data = [], navigation }) {
    console.log(data, "data")
    const scrollX = useSharedValue(0);

    const onScroll = useAnimatedScrollHandler((event) => {
        scrollX.value = event.contentOffset.x;
    });

    return (
        <View
            style={{
                position: "absolute",
                top: -40,
                width: "100%",
                height: ITEM_SIZE,
                overflow: "visible",

                zIndex: 20,      // ⭐ ADD

            }}
        >
            <Animated.FlatList
                horizontal
                data={data}
                keyExtractor={(_, i) => i.toString()}
                showsHorizontalScrollIndicator={false}
                onScroll={onScroll}
                scrollEventThrottle={16}
                snapToInterval={ITEM_SIZE + SPACING}
                decelerationRate="fast"
                removeClippedSubviews={false}   // ⭐ MOST IMPORTANT
                style={{
                    overflow: "visible",        // ⭐ allow outside render
                }}
                contentContainerStyle={{
                    paddingHorizontal: width / 2 - ITEM_SIZE / 2,
                }}
                renderItem={({ item, index }) => (
                    <ArcItem
                        item={item}
                        index={index}
                        scrollX={scrollX}
                        navigation={navigation}
                    />
                )}
            />
        </View>
    );
}
