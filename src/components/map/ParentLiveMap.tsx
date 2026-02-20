import React, { useMemo } from "react";
import MapView, {
  Marker,
  UrlTile,
  Circle,
  Polyline,
} from "react-native-maps";
import { View } from "react-native";

type Child = {
  _id: string;
  name: string;
  coordinates: { lat: number; lng: number };
  movementStatus: string;
  batteryLevel: number;
  trail?: { lat: number; lng: number }[];
};

type Props = {
  childrenList: Child[];
  safeZones: any[];
  parentLocation?: { lat: number; lng: number };
};

export default function ParentLiveMap({
  childrenList,
  safeZones=[] ,
  parentLocation ={ lat: 20 , lng: 55 },
}: Props) {
  const initialRegion = useMemo(() => {
    if (childrenList.length === 0) {
      return {
        latitude: 28.4595,
        longitude: 77.0266,
        latitudeDelta: 0.05,
        longitudeDelta: 0.05,
      };
    }

    return {
      latitude: childrenList[0].coordinates.lat,
      longitude: childrenList[0].coordinates.lng,
      latitudeDelta: 0.05,
      longitudeDelta: 0.05,
    };
  }, [childrenList]);

  return (
    <View style={{ height: 350, borderRadius: 16, overflow: "hidden" }}>
      <MapView style={{ flex: 1 }} initialRegion={initialRegion} >
        {/* OSM Tiles */}
        <UrlTile
         urlTemplate="https://a.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
          maximumZ={19}
        />

        {/* Parent Marker */}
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

        {/* Child Markers */}
        {childrenList.map((child) => (
          <React.Fragment key={child._id}>
            <Marker
              coordinate={{
                latitude: child.coordinates.lat,
                longitude: child.coordinates.lng,
              }}
              title={child.name}
              description={child.movementStatus}
              pinColor={
                child.movementStatus === "moving" ? "orange" : "green"
              }
            />

            {/* Movement Trail */}
            {child.trail && child.trail.length > 1 && (
              <Polyline
                coordinates={child.trail.map((p) => ({
                  latitude: p.lat,
                  longitude: p.lng,
                }))}
                strokeWidth={3}
                strokeColor="orange"
              />
            )}
          </React.Fragment>
        ))}

        {/* Safe Zones */}
        {safeZones.map((zone) => (
          <Circle
            key={zone._id}
            center={{
              latitude: zone.lat,
              longitude: zone.lng,
            }}
            radius={zone.radius}
            strokeColor="blue"
            fillColor="rgba(0,0,255,0.15)"
          />
        ))}
      </MapView>
    </View>
  );
}
