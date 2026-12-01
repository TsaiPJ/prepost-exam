// ============================================================
//  Firebase 設定（只需填一次）
//  已填好：Firebase 專案 clinical-microbiology-exam（應用程式 exam-web）
//  TEACHER_EMAILS 要和 Firestore 規則裡的教師名單一致。
// ============================================================

const firebaseConfig = {
  apiKey: "AIzaSyALvjQSf-vODKsczgn_sQ3VXFOqj8t--a4",
  authDomain: "clinical-microbiology-exam.firebaseapp.com",
  projectId: "clinical-microbiology-exam",
  storageBucket: "clinical-microbiology-exam.firebasestorage.app",
  messagingSenderId: "631434492921",
  appId: "1:631434492921:web:6b0c630023c821d1519b28"
};

const TEACHER_EMAILS = [
  "9808001@gs.ncku.edu.tw",
  "701230@gmail.com"
];

// ---- 以下不用修改 ----
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.firestore();

function isTeacherEmail(email) {
  return !!email && TEACHER_EMAILS.map(e => e.toLowerCase()).includes(email.toLowerCase());
}

function escapeHtml(s) {
  return String(s ?? "").replace(/[&<>"']/g, c =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function baseUrl() {
  return location.href.replace(/[^/]*([?#].*)?$/, "");
}
