import React, { useEffect, useMemo, useRef } from "react";
import MapView, { Marker, UrlTile, Circle, Polyline } from "react-native-maps";
import { View, Text, TouchableOpacity } from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { getDistanceInKm, isInsideSafeZone } from "../../utils/mapUtils";

export default function ParentLiveMap({
  childrenList,
  safeZones = [],
  parentLocation,
  onFullScreen,
  FullMap,
}) {
  const mapRef = useRef(null);

  const initialRegion = useMemo(() => {
    return {
      latitude: parentLocation?.lat || 28.4595,
      longitude: parentLocation?.lng || 77.0266,
      latitudeDelta: 0.05,
      longitudeDelta: 0.05,
    };
  }, [parentLocation]);

  const fitAll = () => {
    const points = [];

    if (parentLocation) {
      points.push({
        latitude: parentLocation.lat,
        longitude: parentLocation.lng,
      });
    }

    childrenList.forEach((child) => {
      points.push({
        latitude: child.coordinates.lat,
        longitude: child.coordinates.lng,
      });

      if (child.safeZone) {
        points.push({
          latitude: child.safeZone.center.lat,
          longitude: child.safeZone.center.lng,
        });
      }
    });

    if (points.length > 0) {
      mapRef.current?.fitToCoordinates(points, {
        edgePadding: { top: 100, right: 100, bottom: 100, left: 100 },
        animated: true,
      });
    }
  };

  useEffect(() => {
    setTimeout(() => {
      fitAll();
    }, 500);
  }, [childrenList]);


  return (
    <View style={{ flex: 1, height: 350, borderRadius: 16, overflow: "hidden" }}>
      <MapView
        ref={mapRef}
        style={{ flex: 1 }}
        initialRegion={initialRegion}
        showsUserLocation={false}
        showsMyLocationButton={false}
      >




        {/* <UrlTile
          urlTemplate="https://a.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
          maximumZ={19}
        /> */}

        {/* 🟢 Safe Zones */}
        {/* {safeZones.map((zone) => (
          <Circle
            key={zone._id}
            center={{ latitude: zone.lat, longitude: zone.lng }}
            radius={Number(zone.radius)}

            strokeWidth={4}
            strokeColor="#22C55E"
            fillColor="rgba(34,197,94,0.25)"
          />
        ))} */}

        {/* 🔵 Parent */}
        {parentLocation && (
          <Marker
            coordinate={{
              latitude: parentLocation.lat,
              longitude: parentLocation.lng,
            }}
            title="You"
            pinColor="blue"
          />
        )}

        {/* 🔴 Children */}
        {childrenList.map((child, index) => {
          // const isSafe = safeZones.some((zone) =>
          //   isInsideSafeZone(
          //     child.coordinates.lat,
          //     child.coordinates.lng,
          //     zone.lat,
          //     zone.lng,
          //     zone.radius
          //   )
          // );

          const inside = child.safeZone
            ? isInsideSafeZone(
              child.coordinates.lat,
              child.coordinates.lng,
              child.safeZone.center.lat,
              child.safeZone.center.lng,
              3000
            )
            : true;


          {/* 🟢 Child Safe Zone Circle */ }
          {
            child.safeZone && (
              <Circle
                center={{
                  latitude: child.safeZone.center.lat,
                  longitude: child.safeZone.center.lng,
                }}
                radius={3000}
                strokeWidth={4}
                strokeColor={inside ? "#22C55E" : "#EF4444"}
                fillColor={
                  inside
                    ? "rgba(34,197,94,0.25)"
                    : "rgba(239,68,68,0.25)"
                }
              />
            )
          }
          return (
            <React.Fragment key={child._id}>
              <Marker
                coordinate={{
                  latitude: child.coordinates.lat,
                  longitude: child.coordinates.lng,
                }}
                title={child.name}
                pinColor={inside ? "green" : "red"}
              />

              {/* Parent → Child */}
              {parentLocation && (
                <>
                  <Polyline
                    coordinates={[
                      {
                        latitude: parentLocation.lat,
                        longitude: parentLocation.lng,
                      },
                      {
                        latitude: child.coordinates.lat,
                        longitude: child.coordinates.lng,
                      },
                    ]}
                    strokeWidth={2}
                    strokeColor="#2563EB"
                  />

                  <Marker
                    coordinate={{
                      latitude:
                        (parentLocation.lat + child.coordinates.lat) / 2,
                      longitude:
                        (parentLocation.lng + child.coordinates.lng) / 2,
                    }}
                  >
                    <View
                      style={{
                        backgroundColor: "#fff",
                        padding: 4,
                        borderRadius: 6,
                      }}
                    >
                      <Text style={{ fontSize: 10 }}>
                        {getDistanceInKm(
                          parentLocation.lat,
                          parentLocation.lng,
                          child.coordinates.lat,
                          child.coordinates.lng
                        ).toFixed(2)} km
                      </Text>
                    </View>
                  </Marker>
                </>
              )}

              {/* Child ↔ Child (All pairs) */}
              {/* {childrenList.slice(index + 1).map((other) => (
                <Polyline
                  key={other._id}
                  coordinates={[
                    {
                      latitude: child.coordinates.lat,
                      longitude: child.coordinates.lng,
                    },
                    {
                      latitude: other.coordinates.lat,
                      longitude: other.coordinates.lng,
                    },
                  ]}
                  strokeWidth={1}
                  strokeColor="#9333EA"
                />
              ))} */}



              {childrenList.slice(index + 1).map((other) => {
                const distance = getDistanceInKm(
                  child.coordinates.lat,
                  child.coordinates.lng,
                  other.coordinates.lat,
                  other.coordinates.lng
                );

                return (
                  <React.Fragment key={other._id}>
                    <Polyline
                      coordinates={[
                        {
                          latitude: child.coordinates.lat,
                          longitude: child.coordinates.lng,
                        },
                        {
                          latitude: other.coordinates.lat,
                          longitude: other.coordinates.lng,
                        },
                      ]}
                      strokeWidth={2}
                      strokeColor="#A855F7"
                    />

                    <Marker
                      coordinate={{
                        latitude:
                          (child.coordinates.lat + other.coordinates.lat) / 2,
                        longitude:
                          (child.coordinates.lng + other.coordinates.lng) / 2,
                      }}
                    >
                      <View
                        style={{
                          backgroundColor: "#fff",
                          paddingHorizontal: 6,
                          paddingVertical: 2,
                          borderRadius: 6,
                        }}
                      >
                        <Text style={{ fontSize: 10 }}>
                          {distance.toFixed(2)} km
                        </Text>
                      </View>
                    </Marker>
                  </React.Fragment>
                );
              })}

            </React.Fragment>
          );
        })}
      </MapView>

      {/* 🔍 Fit */}
      <TouchableOpacity
        onPress={fitAll}
        style={{
          position: "absolute",
          bottom: 15,
          right: 15,
          backgroundColor: "#fff",
          padding: 10,
          borderRadius: 25,
        }}
      >
        <Ionicons name="locate-outline" size={20} />
      </TouchableOpacity>

      {/* 🔳 Full Screen */}
      <TouchableOpacity
        onPress={onFullScreen}
        style={{
          position: "absolute",
          top: 15,
          right: 15,
          backgroundColor: "#fff",
          padding: 8,
          borderRadius: 20,
        }}
      >
        <Ionicons name="expand-outline" size={18} />
      </TouchableOpacity>
    </View>
  );
}
