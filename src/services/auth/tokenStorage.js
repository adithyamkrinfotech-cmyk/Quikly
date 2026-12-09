let authToken = '';
let currentUser = null;

export const tokenStorage = {
  setSession({ token, user }) {
    authToken = token || '';
    currentUser = user || null;
  },
  getToken() {
    return authToken;
  },
  getUser() {
    return currentUser;
  },
  clearSession() {
    authToken = '';
    currentUser = null;
  },
};

export default tokenStorage;
