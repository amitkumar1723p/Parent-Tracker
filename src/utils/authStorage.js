// src/utils/authStorage.js

import { storeTokens, storeToken, removeTokens, getTokens } from "./keychainStorage";
import mmkvStorage from "./mmkvstorage";

const USER_KEY = "user";


export const authChangeListeners = [];

export const triggerAuthChanged = () => {
  authChangeListeners.forEach(cb => cb());
};

export const onAuthChanged = (cb) => {
  authChangeListeners.push(cb);
};

console.log(authChangeListeners, "authChangeListeners", authChangeListeners)


// ----------------------------
// 🔐 SAVE AUTH DATA
// ----------------------------
export async function saveAuth({ accessToken, refreshToken, user }) {
  try {
    await storeTokens(accessToken, refreshToken);
    mmkvStorage.setItem(USER_KEY, user);
    triggerAuthChanged();;
    return true;

  } catch (e) {
    console.log("saveAuth error:", e);
    return false;
  }
}

// ----------------------------
// 🔓 GET AUTH DATA
// ----------------------------
export async function getAuth() {
  try {
    console.log("getAuth .................");

    const tokens = await getTokens();
    const user = mmkvStorage.getItem(USER_KEY);
    return { tokens, user };


  } catch (e) {
    console.log("getAuth error:", e);
    return { token: null, user: null };
  }
}

// ----------------------------
// ❌ REMOVE AUTH DATA (LOGOUT)
// ----------------------------
export async function removeAuth() {
  try {
    await removeTokens();
    mmkvStorage.removeItem(USER_KEY);
    triggerAuthChanged();
    return true;
  } catch (e) {
    console.log("removeAuth error:", e);
    return false;
  }
}

export function getUser() {
  const user = mmkvStorage.getItem(USER_KEY);
  return user
}



