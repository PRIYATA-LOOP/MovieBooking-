import { db } from "../config/Firebase";
import { collection, getDocs } from "firebase/firestore";

export default async function useFirestore(col) {
  const snap = await getDocs(collection(db, col));
  return snap.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
}
