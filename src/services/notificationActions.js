import { getToken } from "../utils/keychainStorage"; // ✅ same function jo RTK baseApi me use ho raha
import { ENV } from "../../config/env";

// NOTE: path apne project ke according adjust kar lena

const BASE_URL = ENV.BASE_URL; // ✅ same as baseApi
async function callApi(url, method, body) {
    const token = await getToken();

    const res = await fetch(`${BASE_URL}${url}`, {
        method,
        headers: {
            "Content-Type": "application/json",
            Authorization: token ? `Bearer ${token}` : "",
            "x-client-type": "mobile-app",
        },
        body: body ? JSON.stringify(body) : undefined,
    });

    const data = await res.json().catch(() => null);

    if (!res.ok) {
        throw data || { message: "Request failed" };
    }

    return data;
}

export async function acceptConnectionFromNotification(childId) {
    console.log('accrpt connection request')
    // ✅ IMPORTANT: apne backend route ke according body match karo
    // If your API expects { requestId } then send that
    return callApi("/connection/v1/approve-connection", "POST", { childId });
}

export async function rejectConnectionFromNotification(childId) {
    return callApi("/connection/v1/reject-connection", "POST", { childId });
}
