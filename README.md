# Week 5 – Array Function Assignment

## Identitas
- Nama  : Muhammad Fawaz Hadimatulloh
- NIM   : F1D02310079

## Deskripsi Tugas
Pada tugas minggu ini saya mengeksplor enam metode penting pada array JavaScript (`map`, `filter`, `reduce`, `find`, `some`, `every`) dengan data yang dekat dengan identitas saya. Fokusnya adalah memahami kegunaan tiap metode sekaligus menampilkan hasil eksekusinya sebagai dokumentasi.

## Implementasi

### map()
- Tujuan: Membuat seluruh nama dan label dalam data tampil seragam dengan huruf kapital supaya mudah dibaca.
- Screenshot: ![map()](screenshot/map-method.png)

### filter()
- Tujuan: Menyaring elemen dengan panjang karakter lebih dari 5 huruf untuk mengetahui siapa saja yang namanya relatif panjang.
- Screenshot: ![filter()](screenshot/filter-method.png)

### reduce()
- Tujuan: Menjumlahkan total huruf dari seluruh elemen agar terlihat seberapa besar kumpulan data nama ini.
- Screenshot: ![reduce()](screenshot/reduce-method.png)

### find()
- Tujuan: Menemukan elemen pertama yang diawali huruf `F`, yang sekaligus merepresentasikan inisial nama saya.
- Screenshot: ![find()](screenshot/find-method.png)

### some()
- Tujuan: Mengecek apakah ada elemen dengan panjang karakter lebih dari 10 huruf sebagai indikator nama yang sangat panjang.
- Screenshot: ![some()](screenshot/some-method.png)

### every()
- Tujuan: Memastikan seluruh elemen punya panjang lebih dari 3 huruf untuk melihat konsistensi dasar dari kumpulan nama ini.
- Screenshot: ![every()](screenshot/every-method.png)

## Cara Menjalankan
1. Pastikan Node.js sudah terpasang.
2. Jalankan perintah `node arrayMethods_F1D02310079.js` pada terminal di folder ini.
3. Gunakan hasil keluaran terminal untuk diabadikan sebagai screenshot sesuai kebutuhan tugas.
![Hasil Run](screenshot/hasil-program.png)
![Hasil Run](screenshot/hasil-program2.png)

## Kesimpulan
Setiap metode array punya peran unik: `map` melakukan transformasi serentak, `filter` hanya menyisakan elemen yang lolos kriteria, `reduce` merangkum data menjadi satu nilai, `find` mencari elemen pertama yang sesuai, `some` cukup tahu apakah ada elemen yang memenuhi syarat, sementara `every` memastikan kondisi berlaku untuk semuanya. Dipakai bersama, metode-metode ini membuat pengolahan data terasa lebih fleksibel dan mudah diarahkan sesuai kebutuhan analisis.
