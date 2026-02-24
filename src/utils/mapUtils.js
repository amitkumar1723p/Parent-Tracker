export const getDistanceInKm = (lat1, lon1, lat2, lon2) => {
    const R = 6371; // Earth radius in KM

    const dLat = (lat2 - lat1) * (Math.PI / 180);
    const dLon = (lon2 - lon1) * (Math.PI / 180);

    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(lat1 * (Math.PI / 180)) *
        Math.cos(lat2 * (Math.PI / 180)) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    return R * c; // distance in KM
};

export const isInsideSafeZone = (
    childLat,
    childLng,
    zoneLat,
    zoneLng,
    radiusInMeters
) => {
    const distanceInKm = getDistanceInKm(
        childLat,
        childLng,
        zoneLat,
        zoneLng
    );

    return distanceInKm <= radiusInMeters / 1000;
};

export const formatDistance = (km) => {
    if (km < 1) {
        return (km * 1000).toFixed(0) + " m";
    }
    return km.toFixed(2) + " km";
};
