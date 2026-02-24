// Mock Firebase Auth Service

export const signIn = async (email, password) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (email && password) {
        resolve({
          uid: '12345',
          email: email,
          displayName: 'Test User',
        });
      } else {
        reject(new Error('Invalid email or password'));
      }
    }, 500);
  });
};

export const signUp = async (email, password) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (email && password) {
        resolve({
          uid: '67890',
          email: email,
          displayName: 'New User',
        });
      } else {
        reject(new Error('Invalid email or password'));
      }
    }, 500);
  });
};

export const signOut = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve();
    }, 500);
  });
};
