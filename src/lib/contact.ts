import { collection, addDoc, serverTimestamp } from 'firebase/firestore'
import { db } from './firebase'

export interface ContactMessage {
  name: string
  email: string
  subject: string
  message: string
}

export async function sendContactMessage(data: ContactMessage) {
  try {
    await addDoc(collection(db, 'messages'), {
      ...data,
      createdAt: serverTimestamp(),
      read: false,
    })
    return { success: true }
  } catch (error) {
    console.error('Error sending message:', error)
    return { success: false, error }
  }
}
