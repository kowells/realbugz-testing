# Test Strategy - RealBugz Form Testing

## 📌 Objective
Tujuan dari pengujian ini adalah untuk memastikan bahwa fitur form pada aplikasi RealBugz berjalan dengan baik, validasi input berfungsi dengan benar, serta tidak terdapat bug yang mengganggu pengalaman pengguna.

---

## 🎯 Scope of Testing
Pengujian difokuskan pada:
- Form input pengguna
- Validasi field (required & optional)
- Interaksi tombol (submit/reset)
- Error handling
- Response setelah submit

---

## 🚫 Out of Scope
- Integrasi dengan sistem eksternal
- Performance testing skala besar
- Security testing mendalam (hanya basic validation)

---

## 🧪 Testing Types
Jenis pengujian yang dilakukan:

- Functional Testing  
- UI Testing  
- Validation Testing  
- Exploratory Testing  
- Basic Security Testing (input validation sederhana)  
- Regression Testing (untuk automation)

---

## 🛠️ Tools Used
- Playwright → UI Automation  
- Browser (Chrome) → Manual Testing  
- Google Spreadsheet → Test Case  
- Trello → Bug Tracking  

---

## 🔍 Test Approach
Pendekatan yang digunakan:
- Manual testing untuk eksplorasi dan validasi awal
- Automation testing menggunakan Playwright untuk:
  - Test berulang (regression)
  - Validasi skenario utama
- Exploratory testing untuk menemukan bug yang tidak tercover test case

---

## ✅ Entry Criteria
- Aplikasi dapat diakses
- Form dapat digunakan

---

## 🏁 Exit Criteria
- Semua test case sudah dijalankan
- Bug sudah didokumentasikan
- Tidak ada bug critical yang belum dilaporkan

---

## ⚠️ Risks
- Validasi form tidak konsisten
- Error handling tidak jelas
- Field optional berperilaku seperti required