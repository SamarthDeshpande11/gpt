
import {initializeApp} from "firebase/app"
import {getAuth, GoogleAuthProvider} from "firebase/auth"

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "cortexai-a3eb6.firebaseapp.com",
  projectId: "cortexai-a3eb6",
  storageBucket: "cortexai-a3eb6.firebasestorage.app",
  messagingSenderId: "67332337262",
  appId: "1:67332337262:web:70507cacc5fe253959407f"
};

const app = initializeApp(firebaseConfig);
export const auth=getAuth(app)
export const googleProvider=new GoogleAuthProvider()