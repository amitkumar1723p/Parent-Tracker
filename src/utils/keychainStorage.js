import * as Keychain from 'react-native-keychain';

export const storeTokens = async (accessToken, refreshToken) => {
  await Keychain.setGenericPassword(
    'auth',
    JSON.stringify({ accessToken, refreshToken })
  );
};

export const getTokens = async () => {
  const credentials = await Keychain.getGenericPassword();

  console.log(credentials, "credentials")
  if (!credentials) return null;
  return JSON.parse(credentials.password);
};

export const getAccessToken = async () => {
  const tokens = await getTokens();
  return tokens?.accessToken || null;
};

export const removeTokens = async () => {
  await Keychain.resetGenericPassword();
};
