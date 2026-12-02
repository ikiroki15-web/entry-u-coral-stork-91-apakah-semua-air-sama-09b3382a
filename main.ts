// Apakah semua air sama? — satu baris jawaban (Bahasa Indonesia).
//
// Juri: komedian Indonesia yang jenaka, pairwise, kriteria berurutan:
// on-subject + alasan dulu, lalu wit, ketajaman, kejelasan, orisinalitas.
// Gate: /output/entry.txt harus UTF-8, 1-140 karakter, bukan spasi saja.
// Tie-break akhir: teks lebih pendek menang, lalu receipt lebih awal —
// jadi baris final dijaga tetap ringkas.
//
// Kandidat yang dipertimbangkan (semua ≤140 karakter):
//  1. "Tidak. Air keran sok suci, air hujan sok puitis, air mata asin
//     karena pernah jadi saksi — sama-sama H2O, beda nasib."
//     -> PILIHAN FINAL. Jawaban langsung "Tidak" + alasan (sumber dan
//        nasib tiap air beda), personifikasi jenaka, kontras tajam,
//        jelas sekali baca, tidak pakai klise air got / air zamzam.
//  2. "Sama-sama basah, beda nasib: air mineral dijual mahal, air hujan
//     gratis, air matamu malah dibayar dengan kenangan."
//     -> Runner-up. Bagus, tapi punchline "dibayar dengan kenangan"
//        lebih puitis daripada lucu, kalah tajam dari #1.
//  3. "Tidak — kalau semua air sama, kenapa air zamzam dijual per botol
//     dan air hujan cuma numpang lewat di genteng?"
//     -> Lucu, tapi bentuknya pertanyaan retoris, bukan jawaban tegas;
//        kriteria 1 (jawaban + alasan) lebih lemah.
//  4. "Tidak. Air putih polos, air kelapa manis, air mata asin —
//     ketiganya H2O, tapi cuma satu yang bikin kamu nangis duluan."
//     -> Manis, tapi "bikin kamu nangis duluan" agak kabur.
//  5. "Semua air sama? Tanya ikan: air laut asin, air tawar tawar,
//     air matamu asin karena garamnya dari kecewa."
//     -> Pembuka pertanyaan melemahkan ketegasan jawaban.
//  6. "Tidak. Air sumur dingin, air teh hangat, air mata panas —
//     sama-sama H2O, beda suhu, beda cerita."
//     -> Rapi dan puitis, tapi "beda suhu" bukan alasan yang tajam.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Tidak. Air keran sok suci, air hujan sok puitis, air mata asin karena pernah jadi saksi — sama-sama H2O, beda nasib.";

// Gate check (diperiksa juga oleh sealed scorer di server): 1-140 karakter.
const length = [...LINE].length;
if (length < 1 || length > 140) {
  throw new Error(`entry length ${length} is outside the 1-140 gate`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (LINE.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
