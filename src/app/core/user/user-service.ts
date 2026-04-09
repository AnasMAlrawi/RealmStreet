import { Injectable, inject } from '@angular/core';
import { Firestore, doc, setDoc, serverTimestamp } from '@angular/fire/firestore';

@Injectable({ providedIn: 'root' })
export class UserService {
  private firestore = inject(Firestore);

  createUserDocument(uid: string, displayName: string, email: string): Promise<void> {
    return setDoc(doc(this.firestore, `users/${uid}`), {
      displayName,
      email,
      balance: 100000,
      joinedAt: serverTimestamp(),
      totalPortfolioValue: 100000,
    });
  }
}
