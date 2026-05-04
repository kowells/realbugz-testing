# Test Scenario - RealBugz Form

## 📌 Feature: Form Submission

---

## 🔐 Authentication / Access
1. User dapat mengakses halaman form
2. Halaman form dapat dibuka tanpa error

---

## 🧾 Input Field Testing

### Required Field
3. User mengisi semua field valid → form berhasil disubmit
4. User submit tanpa isi field required → muncul error
5. Error message tampil dengan jelas

---

### Optional Field
6. User tidak mengisi field optional → form tetap bisa submit
7. Field optional tidak memunculkan error required ❗

---

### Invalid Input
8. User mengisi data tidak valid → muncul validasi error
9. Format input (email/number) divalidasi dengan benar

---

## 🔘 Button Testing
10. Tombol submit berfungsi dengan benar
11. Tombol tidak bisa diklik jika validasi belum terpenuhi
12. Tidak terjadi double submit saat klik berkali-kali

---

## ⚠️ Error Handling
13. Error message sesuai dengan kondisi error
14. Tidak ada error yang membingungkan user

---

## 🔁 Form Behavior
15. Form reset setelah submit berhasil (jika ada)
16. Data tidak hilang sebelum submit (kecuali refresh)

---

## 🔍 Exploratory Testing
17. Input karakter aneh (script, simbol) → tidak menyebabkan crash
18. Ubah urutan input → sistem tetap stabil
19. Coba submit berkali-kali → tidak error

---

## 🔐 Basic Security Testing
20. Input script sederhana tidak dieksekusi (XSS basic)
21. Tidak bisa bypass validasi required