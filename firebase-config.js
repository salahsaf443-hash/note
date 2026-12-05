// ============================================================
//  إعدادات Firebase — المكان الوحيد اللي بتعدّل فيه
//  ورّق القيم دي من: Firebase Console > Project settings > Your apps > Web app
//  لو سيبتها كما هي، التطبيق هيشتغل "محلي فقط" على الجهاز ده (من غير مزامنة).
// ============================================================
export const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};
