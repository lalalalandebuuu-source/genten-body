import { db } from "./firebase";
import { doc, setDoc, getDoc, collection, query, where, getDocs } from "firebase/firestore";
export async function saveSetLog(uid, date, exerciseId, setNum, data) {
  const id = date + "_" + exerciseId + "_" + setNum;
  await setDoc(doc(db, "users", uid, "setLogs", id), { ...data, date, exerciseId, set: setNum, updatedAt: new Date().toISOString() });
}
export async function getSetLogsForDate(uid, date) {
  const q = query(collection(db, "users", uid, "setLogs"), where("date", "==", date));
  const snap = await getDocs(q); const result = {};
  snap.forEach((d) => { result[d.id] = d.data(); }); return result;
}
export async function getSetLogsForMonth(uid, year, month) {
  const startDate = year + "-" + String(month + 1).padStart(2, "0") + "-01";
  const endDate = year + "-" + String(month + 1).padStart(2, "0") + "-31";
  const q = query(collection(db, "users", uid, "setLogs"), where("date", ">=", startDate), where("date", "<=", endDate));
  const snap = await getDocs(q); const result = {};
  snap.forEach((d) => { result[d.id] = d.data(); }); return result;
}
export async function saveUserSettings(uid, settings) {
  await setDoc(doc(db, "users", uid, "settings", "main"), { ...settings, updatedAt: new Date().toISOString() });
}
export async function getUserSettings(uid) {
  const snap = await getDoc(doc(db, "users", uid, "settings", "main"));
  return snap.exists() ? snap.data() : null;
}
export async function saveCustomExercises(uid, exercises) {
  await setDoc(doc(db, "users", uid, "settings", "customExercises"), { exercises, updatedAt: new Date().toISOString() });
}
export async function getCustomExercises(uid) {
  const snap = await getDoc(doc(db, "users", uid, "settings", "customExercises"));
  return snap.exists() ? snap.data().exercises : {};
}
