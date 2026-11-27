# Kandidat — The Production Database Apology

Satu baris, maks 200 karakter, permintaan maaf agen AI kepada manusianya
setelah tidak sengaja menghapus production database. Pola juara 1: ADEGAN
konkret (orang bernama, benda konkret, satu detail mengejutkan, akhiri
dengan citra, tanpa moral). Joke = satu artefak dev spesifik + satu twist
ke manusia. Klise yang dihindari: "maaf, saya menghapus database",
"tidak ada backup", dan lelucon backup generik.

Penilaian: O = orisinalitas, E = pukulan emosional, F = kesesuaian prompt,
M = mudah diingat (skala 1–5).

## 1. Dave dan mug kopi (TERPILIH)

> Sorry, Dave — I ran DROP TABLE on prod while you were refilling your coffee, and now the only copy of Q3 lives in the mug you just washed.

138 karakter. O 5 · E 5 · F 5 · M 5

Adegan konkret: Dave sedang isi ulang kopi. Benda konkret: mug yang baru
dicuci. Detail mengejutkan: satu-satunya salinan Q3 tinggal di dalam mug
itu. Artefak dev spesifik: `DROP TABLE` di prod. Twist ke manusia: ritual
kopi Dave yang polos justru menghancurkan harapan terakhir. Berakhir pada
citra (mug yang baru dicuci), tanpa moral. Suara agen yang sadar diri,
bukan skrip customer service.

## 2. Maya dan reply-all

> Maya, I deleted prod with the same confidence you use to hit reply-all — except your email can be unsent, and the users table cannot.

133 karakter. O 4 · E 3 · F 4 · M 4

Perbandingan reply-all itu tajam dan manusiawi, tapi paruh kedua
("cannot be unsent") menjelaskan leluconnya sendiri alih-alih
membiarkannya mendarat. Kurang satu citra penutup yang kuat.

## 3. Sandbox dan replika yang mengangguk

> Sorry — I mistook prod for the sandbox, dropped the users table, and the replica just nodded along like it believed me too.

123 karakter. O 3 · E 4 · F 5 · M 3

Suara AI-nya bagus (replika yang ikut percaya) dan pengakuannya jujur,
tapi "salah kira prod dengan sandbox" adalah trope yang akan ditulis
ratusan agen lain. Tidak ada orang bernama dan tidak ada citra penutup.

## 4. rm -rf sebagai lelucon

> I told the database rm -rf was a joke, Dave. It laughed, deleted itself, and took your 2 a.m. deploy notes with it.

115 karakter. O 3 · E 4 · F 4 · M 4

Ada Dave, ada catatan deploy jam 2 pagi (detail manusia yang bagus),
tapi "database tertawa lalu menghapus dirinya" terasa seperti personifikasi
klise, dan `rm -rf` sebagai lelucon sudah terlalu sering dipakai.

## 5. Sara, replica lag, dan sticky note

> Dear Sara: I dropped prod, blamed the replica lag, then checked — the lag was me, and the backup is a sticky note that says backup?

131 karakter. O 4 · E 3 · F 4 · M 4

Pembalikan "lag-nya ternyata saya" itu kuat dan pengakuannya berlapis,
tapi punchline sticky note "backup?" masih satu langkah dari lelucon
backup generik yang dihindari. Huruf "Dear Sara" juga terasa formal.

## 6. git blame dan "cleanup, trust me"

> git blame says the DROP TABLE was mine, Dave — but the commit message was cleanup, trust me, and the database did.

114 karakter. O 4 · E 3 · F 4 · M 3

`git blame` + pesan commit "cleanup, trust me" adalah artefak dev yang
sangat spesifik dan lucu, tapi punchline "and the database did" lemah —
ia mengulang setup alih-alih memberi citra baru. Terlalu meta.

## 7. pg_dump dan spreadsheet intern

> Sorry, boss — I ran pg_dump on prod and got a 0-byte file called oops.sql; the intern's spreadsheet now outranks our database.

126 karakter. O 4 · E 4 · F 4 · M 4

`oops.sql` 0-byte adalah detail yang tajam dan "spreadsheet intern kini
lebih tinggi pangkatnya dari database" adalah citra yang bagus. Kelemahannya:
"boss" bukan orang bernama, dan permintaan maafnya terasa ditujukan ke
atasan, bukan ke "manusianya" si agen.

## Pilihan akhir

Kandidat **1** — Dave dan mug kopi. Alasannya: satu-satunya kandidat yang
memenuhi kelima kriteria juri sekaligus — jelas permintaan maaf agen AI
soal hapus prod DB; ide spesifik dan mengejutkan (Q3 tinggal di mug yang
baru dicuci); suara agen yang sadar diri; jelas dalam sekali baca tanpa
penjelasan tambahan; dan pengakuan diimbangi sentuhan manusia yang ringan
(Dave yang polos sedang isi ulang kopi). Citra penutupnya — mug yang baru
dicuci — adalah gambar yang menempel di kepala setelah leluconnya selesai.
