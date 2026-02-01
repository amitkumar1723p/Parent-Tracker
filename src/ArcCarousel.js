


import React from "react";
import { View, Text, Dimensions, TouchableOpacity } from "react-native";
import Animated, {
    useSharedValue,
    useAnimatedScrollHandler,
    useAnimatedStyle,
    interpolate,
    Extrapolate,
} from "react-native-reanimated";

//////////////////////////////////////////////////////
// 📱 Responsive helper
//////////////////////////////////////////////////////

const { width } = Dimensions.get("window");
const scale = (s) => (width / 375) * s;

const ITEM = scale(46);      // elegant size
const SPACING = scale(14);
const ARC = scale(34);

//////////////////////////////////////////////////////
// 🔵 Single Item
//////////////////////////////////////////////////////

const ArcItem = ({ item, index, scrollX, navigation }) => {
    const style = useAnimatedStyle(() => {
        const center = index * (ITEM + SPACING);

        const dist = scrollX.value - center;

        // ⭐ smooth parabolic arc
        const translateY = interpolate(
            dist,
            [-ITEM, 0, ITEM],
            [0, -ARC, 0],
            Extrapolate.CLAMP
        );
        console.log(translateY, "translateY")

        // ⭐ scale highlight
        const scaleVal = interpolate(
            dist,
            [-ITEM, 0, ITEM],
            [0.8, 1.25, 0.8],
            Extrapolate.CLAMP
        );

        const opacity = interpolate(
            dist,
            [-ITEM * 2, 0, ITEM * 2],
            [0.5, 1, 0.5],
            Extrapolate.CLAMP
        );


        return {
            transform: [{ translateY: translateY }, { scale: scaleVal }],
            opacity,
        };
    });


    return (
        <Animated.View style={[
            style,
            {
                width: ITEM + SPACING,   // ⭐ exact snap size
                alignItems: "center",
            },
        ]}>
            <TouchableOpacity
                onPress={() => navigation?.navigate(item)}
                activeOpacity={0.9}
                style={{
                    width: ITEM,
                    height: ITEM,
                    borderRadius: 100,
                    backgroundColor: "#2563EB",
                    justifyContent: "center",
                    alignItems: "center",
                    // marginHorizontal: SPACING / 2,
                    elevation: 10,
                }}
            >
                <Text style={{ color: "#fff", fontSize: scale(12), fontWeight: "600" }}>
                    {item[0]}
                </Text>
            </TouchableOpacity>
        </Animated.View>
    );
};

//////////////////////////////////////////////////////
// 🔵 Carousel
//////////////////////////////////////////////////////

export default function ArcCarousel({ data = [], navigation }) {
    const scrollX = useSharedValue(0);

    const onScroll = useAnimatedScrollHandler((e) => {
        scrollX.value = e.contentOffset.x;
    });

    const SNAP = ITEM + SPACING;
    const offsets = data.map((_, i) => i * SNAP);

    return (
        <View
            pointerEvents="box-none"   // ⭐ pass touches to tab bar
            style={{
                borderColor: "red",
                borderWidth: 1,
                // backgroundColor: "red",
                // position: "absolute",
                // top: -ARC,
                width: "100%",
                // height: ARC + ITEM
                overflow: "visible",
                // zIndex: 20,
                // elevation: 20,
            }}
        >
            <Animated.FlatList
                // pointerEvents="auto"
                horizontal
                data={data}
                keyExtractor={(_, i) => i.toString()}
                showsHorizontalScrollIndicator={false}
                onScroll={onScroll}
                scrollEventThrottle={16}

                snapToOffsets={offsets}
                snapToAlignment="center"
                decelerationRate="fast"

                removeClippedSubviews={false}
                bounces={false}
                overScrollMode="never"

                style={{ overflow: "visible" }}
                contentContainerStyle={{
                    paddingHorizontal: width / 2 - SNAP / 2,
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
