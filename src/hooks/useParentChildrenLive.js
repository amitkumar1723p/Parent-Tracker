import { useEffect, useMemo, useState } from "react";
import io from "socket.io-client";
import { ENV } from "../../config/env";
const SOCKET_URL = ENV.BASE_URL


// baseUrl: ENV.BASE_URL,

export function useParentChildrenLive({ parentId, initialChildren = [] }) {
    const [childrenMap, setChildrenMap] = useState(() => {
        const map = new Map();
        initialChildren.forEach((c) => map.set(c._id, c));
        return map;
    });

    // ✅ convert map -> array
    const childrenList = useMemo(() => Array.from(childrenMap.values()), [childrenMap]);

    useEffect(() => {
        if (!initialChildren.length) return;

        setChildrenMap((prev) => {
            const same =
                prev.size === initialChildren.length &&
                initialChildren.every((c) => prev.get(c._id));

            if (same) return prev; // 🚀 prevent unnecessary update

            const map = new Map();
            initialChildren.forEach((c) => map.set(c._id, c));
            return map;
        });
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
            setChildrenMap((prev) => {
                const old = prev.get(payload.childId);

                // 🚀 अगर location same hai → state update mat karo
                if (
                    old &&
                    old.coordinates?.lat === payload.coordinates?.lat &&
                    old.coordinates?.lng === payload.coordinates?.lng &&
                    old.batteryLevel === payload.batteryLevel &&
                    old.movementStatus === payload.movementStatus
                ) {
                    return prev; // ❌ no change → no re-render
                }

                const next = new Map(prev);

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
