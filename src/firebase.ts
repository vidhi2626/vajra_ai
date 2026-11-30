// Ensure crypto.randomUUID polyfill for non-secure HTTP contexts (e.g. LAN IP address testing)
if (typeof window !== 'undefined') {
  if (!window.crypto) {
    (window as unknown as { crypto: Partial<Crypto> }).crypto = {};
  }
  if (typeof window.crypto.randomUUID !== 'function') {
    (window.crypto as { randomUUID: () => `${string}-${string}-${string}-${string}-${string}` }).randomUUID = function randomUUID() {
      if (typeof window.crypto.getRandomValues === 'function') {
        return ('10000000-1000-4000-8000-100000000000'.replace(/[018]/g, (c: string) =>
          (Number(c) ^ (window.crypto.getRandomValues(new Uint8Array(1))[0] & (15 >> (Number(c) / 4)))).toString(16)
        )) as `${string}-${string}-${string}-${string}-${string}`;
      }
      return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
        const r = (Math.random() * 16) | 0;
        const v = c === 'x' ? r : (r & 0x3) | 0x8;
        return v.toString(16);
      }) as `${string}-${string}-${string}-${string}-${string}`;
    };
  }
}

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
