import AsyncStorage from '@react-native-async-storage/async-storage';

type Listener = (session: any) => void;
const listeners = new Set<Listener>();

export const authHelper = {
  async getSession() {
    try {
      const sessionStr = await AsyncStorage.getItem('user_session');
      return sessionStr ? JSON.parse(sessionStr) : null;
    } catch (e) {
      return null;
    }
  },

  async setSession(session: any) {
    try {
      if (session) {
        await AsyncStorage.setItem('user_session', JSON.stringify(session));
      } else {
        await AsyncStorage.removeItem('user_session');
      }
    } catch (e) {}
    listeners.forEach((l) => l(session));
  },

  subscribe(listener: Listener) {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  },
};
