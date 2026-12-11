import { Injectable } from '@angular/core';
import { firebaseConfig, isFirebaseConfigured } from '../firebase.config';

@Injectable({
  providedIn: 'root',
})
export class FirestoreService {
  readonly isConfigured = isFirebaseConfigured;

  private async getFirestore() {
    if (!isFirebaseConfigured) {
      throw new Error('Firebase todavía no está configurado.');
    }

    const [{ getApps, initializeApp }, { getFirestore }] = await Promise.all([
      import('firebase/app'),
      import('firebase/firestore'),
    ]);

    const app = getApps()[0] ?? initializeApp(firebaseConfig);
    return getFirestore(app);
  }

  async getCollection<T extends object>(
    collectionPath: string,
  ): Promise<Array<T & { id: string }>> {
    const [{ collection, getDocs }, firestore] = await Promise.all([
      import('firebase/firestore'),
      this.getFirestore(),
    ]);

    const snapshot = await getDocs(collection(firestore, collectionPath));

    return snapshot.docs.map((document) => {
      const data = document.data() as T;
      return { ...data, id: document.id };
    });
  }

  async addContactMessage(message: {
    name: string;
    email: string;
    message: string;
  }): Promise<void> {
    const [{ addDoc, collection, serverTimestamp }, firestore] = await Promise.all([
      import('firebase/firestore'),
      this.getFirestore(),
    ]);

    await addDoc(collection(firestore, 'contactMessages'), {
      ...message,
      createdAt: serverTimestamp(),
    });
  }
}
