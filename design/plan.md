# Jentik Nombor: pelan

Folder `10-jentik-nombor`. Bahasa sembang: Bahasa Melayu mudah. Bahasa permainan: Bahasa Melayu.
Cikgu bersetuju dengan pelan ini pada 22 Dis 2026.

## Murid dan matlamat
- 7 tahun, baru belajar membaca. Banyak gambar, sedikit tulisan.
- Tambah nombor 0 hingga 9, jawapan sampai 18.
- Peranti: komputer, tablet, telefon dan skrin besar kelas.

## Cara main (kata cikgu)
- Ayat `A + B = C`, satu tempat kosong. 3 penutup botol bernombor untuk dipilih.
- Murid TEKAN penutup. Budak dalam permainan JENTIK penutup itu ke tempat kosong (animasi).
- Salah: penutup balik, penutup kecil keluar untuk dikira, cuba lagi.
- Betul: dapat satu penutup bergambar.

| Tahap | Jawapan | Tempat kosong | Contoh |
|---|---|---|---|
| 1 | sampai 5 | C | 2 + 1 = ? |
| 2 | sampai 9 | C | 4 + 3 = ? |
| 3 | sampai 9 | rawak A, B, C | 4 + ? = 7 |
| 4 | sampai 18 | rawak A, B, C | ? + 8 = 15 |

- Mode: **5 soalan** (murid pilih tahap) dan **tanpa had** (tahap naik sendiri).
- Profil: nama pendek + gambar pada penutup botol + budak lelaki atau perempuan.
- Papan juara: jumlah penutup dari dua-dua mode, pada peranti itu sahaja.
- 12 penutup bergambar: bunga raya, harimau, wau, durian, penyu, dan lain-lain.
- Tiada suara. Muzik perlahan dan bunyi penutup sahaja. Jadi tiada `my-sounds`.
- Satu jawapan betul = SATU penutup. Cikgu tak nak markah 2 dan 1.

## Pembetulan cikgu selepas contoh pertama (22 Dis 2026)
- Kelas bersepah sikit pada barang sahaja (beg, buku, kertas renyuk). Meja dan kerusi MESTI lurus: cikgu tak nak senget.
- Murid boleh jentik sendiri (seret dan lepas) ATAU tekan sahaja. Tersasar bukan salah: penutup balik.
- Tangan ikut watak: budak lelaki dari kiri (lengan pendek), budak perempuan dari kanan (lengan panjang putih). Kawan di sebelah sana.
- Murid pilih warna penutup sendiri (6 warna, atas meja di skrin utama).
- Meja utama kosong, tiada alat tulis.
- Papan juara berada pada papan kenyataan di dinding depan kelas. Kamera pergi ke situ bila ditekan.

## Rupa (gambar dalam `_references/penutup-botol`)
- 1 kelas: dinding hijau muda dan krim, tingkap nako dengan langsir bunga, papan putih, "Masa Itu Emas", "Sayangilah Ilmu", bendera, papan kenyataan, meja dan kerusi kayu, kipas, lampu panjang.
- 2 budak lelaki: rambut hitam, kemeja putih, tali leher dan seluar biru tua, tali pinggang, kasut hitam.
- 3 budak perempuan: tudung putih, baju kurung putih, kain biru tua, kasut hitam.
- 4 atas meja: pandangan dari atas, penutup hijau untuk dijentik, penutup warna zaitun, bekas pensel, buku, pensel, botol air.
- Tiada muka orang sebenar pada bingkai gambar. Lencana biasa, bukan logo sekolah.

- Telefon tegak: kamera tak boleh langgar siling. Siling disembunyikan bila kamera naik (`room.up`).
- Telefon tegak: meja lebih panjang dan penutup lebih besar (susunan `TALL` dalam `src/main.js`; skrin melintang guna `WIDE`). Telefon dipusing: soalan yang sama disusun semula.

## Pilihan yang dibuat Claude
- Hadiah yang belum ada keluar dahulu, jadi 12 soalan betul memenuhkan balang. Lepas itu rawak.
- Tanpa had: naik tahap selepas 4 betul kali pertama berturut-turut, turun selepas 3 soalan berturut-turut yang ada salah. Tahap diingat.
- Papan juara menunjukkan 6 nama. Kalau pemain di luar 6, namanya mengambil baris akhir. Markah sama, kedudukan sama.
- Nama kosong menjadi nama haiwan. Pemain boleh dibuang (butang tong sampah, ditanya dahulu).
- Logo dan ikon: kucing dan penutup botol hijau.

## Langkah sekarang
Permainan penuh siap dibina, menunggu cikgu cuba. Belum dicuba pada telefon sebenar. Belum dalam talian.
