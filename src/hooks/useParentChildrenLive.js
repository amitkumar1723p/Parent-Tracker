import { useEffect, useMemo, useState } from "react";
import io from "socket.io-client";

const SOCKET_URL = "http://10.170.156.12:4000";

export function useParentChildrenLive({ parentId, initialChildren = [] }) {
    const [childrenMap, setChildrenMap] = useState(() => {
        const map = new Map();
        initialChildren.forEach((c) => map.set(c._id, c));
        return map;
    });

    // ✅ convert map -> array
    const childrenList = useMemo(() => Array.from(childrenMap.values()), [childrenMap]);

    useEffect(() => {
        // when initial changes (API load)
        const map = new Map();
        initialChildren.forEach((c) => map.set(c._id, c));
        setChildrenMap(map);
    }, [initialChildren]);

    useEffect(() => {
        if (!parentId) return;

        const socket = io(SOCKET_URL, {
            transports: ["websocket"],
        });

        socket.on("connect", () => {
            socket.emit("join-parent-room", { parentId });
        });

        socket.on("child-live-update", (payload) => {
            // ✅ update only that child
            setChildrenMap((prev) => {
                const next = new Map(prev);
                const old = next.get(payload.childId) || {};

                next.set(payload.childId, {
                    ...old,
                    coordinates: payload.coordinates,
                    speed: payload.speed,
                    heading: payload.heading,
                    batteryLevel: payload.batteryLevel,
                    isMoving: payload.isMoving,
                    movementStatus: payload.movementStatus,
                    lastLocationAt: payload.lastLocationAt,
                });

                return next;
            });
        });

        return () => {
            socket.disconnect();
        };
    }, [parentId]);

    return { childrenList };
}
