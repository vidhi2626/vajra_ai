import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

// Web app's Firebase configuration from Firebase Console (Project: vajra-ai-1)
export const firebaseConfig = {
  apiKey: "AIzaSyBCW51SYKHNioHPIByc-iLHnYPLnZUZu8c",
  authDomain: "vajra-ai-1.firebaseapp.com",
  projectId: "vajra-ai-1",
  storageBucket: "vajra-ai-1.firebasestorage.app",
  messagingSenderId: "992232885966",
  appId: "1:992232885966:web:191de4f2b9cf8a0a2c0a9f"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

export async function saveInquiryToFirebase(inquiry: {
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}) {
  try {
    const { collection, addDoc, serverTimestamp } = await import('firebase/firestore');
    await addDoc(collection(db, 'inquiries'), {
      ...inquiry,
      createdAt: serverTimestamp(),
      deliveredTo: 'vajra.techworks@gmail.com'
    });
    return true;
  } catch (err) {
    console.warn('[Firebase] Could not save inquiry to Firestore:', err);
    return false;
  }
}
