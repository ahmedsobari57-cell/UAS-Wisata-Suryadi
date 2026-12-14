/* Jelajah Banten - JavaScript, DOM, jQuery, AJAX */
let destinasi = [];                      // data dari AJAX (JSON)
let rencana = [];                        // data rencana kunjungan (array)
let terpilih = null;                     // destinasi yang sedang dilihat

try { rencana = JSON.parse(localStorage.getItem('rencanaBanten')) || []; } catch (e) { rencana = []; }

const rupiah = (n) => n === 0 ? 'Gratis' : 'Rp ' + n.toLocaleString('id-ID');
const simpan = () => localStorage.setItem('rencanaBanten', JSON.stringify(rencana));

/* ---------- Notifikasi (jQuery efek) ---------- */
function notif(pesan, gagal) {
  $('#notif').text(pesan).toggleClass('gagal', !!gagal).stop(true, true).fadeIn(200).delay(2500).fadeOut(400);
}

/* ---------- AJAX: ambil data JSON tanpa reload ---------- */
function muatData() {
  $('#status').text('Memuat data destinasi...');
  $.ajax({ url: 'data/destinasi.json', method: 'GET', dataType: 'json' })
    .done(function (data) {
      destinasi = data;
      isiKategori();
      isiPilihanTujuan();
      tampilkan();
      notif('Data ' + data.length + ' destinasi berhasil dimuat.');
    })
    .fail(function () {
      $('#status').text('Gagal memuat data. Jalankan lewat Live Server atau GitHub Pages, bukan file://.');
      notif('Gagal memuat data destinasi.', true);
    });
}

function isiKategori() {
  const sudah = [];
  $('#kategori').find('option:gt(0)').remove();
  for (let i = 0; i < destinasi.length; i++) {
    const k = destinasi[i].kategori;
    if (sudah.indexOf(k) !== -1) continue;          // continue: lewati kategori duplikat
    sudah.push(k);
    $('#kategori').append($('<option>').val(k).text(k));
  }
}

function isiPilihanTujuan() {
  $('#tujuan').find('option:gt(0)').remove();
  destinasi.forEach(d => $('#tujuan').append($('<option>').val(d.id).text(d.nama)));
}

/* ---------- Tampilkan kartu destinasi (filter + pencarian) ---------- */
function tampilkan() {
  const q = $('#cari').val().toLowerCase().trim();
  const kat = $('#kategori').val();
  let jumlah = 0;
  $('#grid').empty();
  for (let i = 0; i < destinasi.length; i++) {
    const d = destinasi[i];
    if (kat && d.kategori !== kat) continue;
    if (q && (d.nama + ' ' + d.lokasi).toLowerCase().indexOf(q) === -1) continue;
    jumlah++;
    const $card = $('<article>').addClass('card').attr('data-id', d.id);
    const $photo = $('<div>').addClass('photo');
    $('<img>').attr({
      src: d.gambar,
      alt: 'Pemandangan ' + d.nama,
      loading: 'lazy'
    }).appendTo($photo);
    $('<span>').addClass('tag').text(d.kategori).appendTo($photo);
    const $body = $('<div>').addClass('body');
    $('<h3>').text(d.nama).appendTo($body);
    $('<p>').text(d.lokasi).appendTo($body);
    $('<p>').addClass('price').text('Tiket: ' + rupiah(d.harga)).appendTo($body);
    $('<button>').addClass('btn lihat').attr('type', 'button').text('Lihat detail').appendTo($body);
    $card.append($photo, $body).appendTo('#grid');
  }
  $('#status').text(jumlah > 0 ? jumlah + ' destinasi ditampilkan.' : 'Tidak ada destinasi yang cocok. Ubah kata kunci atau kategori.');
}

function cariById(id) {
  for (let i = 0; i < destinasi.length; i++) {
    if (destinasi[i].id === Number(id)) return destinasi[i];
  }
  return null;
}

/* ---------- Estimasi biaya ---------- */
function hitungEstimasi() {
  const d = cariById($('#tujuan').val());
  const n = parseInt($('#jumlah').val(), 10);
  if (!d) { $('#estimasi').text('Estimasi tiket: pilih destinasi dulu.'); return; }
  if (isNaN(n) || n < 1) { $('#estimasi').text('Estimasi tiket: isi jumlah pengunjung.'); return; }
  $('#estimasi').html('Estimasi tiket: <strong>' + rupiah(d.harga * n) + '</strong> (' + n + ' orang x ' + rupiah(d.harga) + ')');
}

/* ---------- Tabel rencana (DOM murni) ---------- */
function tampilkanTabel() {
  const tbody = document.getElementById('isiTabel');
  tbody.innerHTML = '';
  if (rencana.length === 0) {
    const tr = document.createElement('tr');
    const td = document.createElement('td');
    td.colSpan = 7; td.className = 'kosong';
    td.textContent = 'Belum ada rencana. Isi formulir di atas untuk menambah.';
    tr.appendChild(td); tbody.appendChild(tr);
    document.getElementById('ringkasan').textContent = '';
    return;
  }
  let totalOrang = 0, totalBiaya = 0;
  for (let i = 0; i < rencana.length; i++) {
    const r = rencana[i];
    totalOrang += r.jumlah; totalBiaya += r.total;
    const tr = document.createElement('tr');
    const isi = [i + 1, r.nama, r.destinasi, r.tanggal, r.jumlah, rupiah(r.total)];
    isi.forEach(function (v) {
      const td = document.createElement('td');
      td.textContent = v;
      tr.appendChild(td);
    });
    const aksi = document.createElement('td');
    const tombol = document.createElement('button');
    tombol.type = 'button'; tombol.className = 'btn hapus';
    tombol.textContent = 'Hapus';
    tombol.setAttribute('data-index', i);
    aksi.appendChild(tombol); tr.appendChild(aksi);
    tbody.appendChild(tr);
  }
  document.getElementById('ringkasan').textContent =
    rencana.length + ' rencana, ' + totalOrang + ' pengunjung, total tiket ' + rupiah(totalBiaya) + '.';
}

/* ---------- Validasi formulir ---------- */
function validasi() {
  const nama = $('#nama').val().trim();
  const email = $('#email').val().trim();
  const telp = $('#telp').val().trim();
  const tujuan = $('#tujuan').val();
  const tanggal = $('#tanggal').val();
  const jumlah = parseInt($('#jumlah').val(), 10);
  const hariIni = new Date().toISOString().slice(0, 10);

  const aturan = [
    ['nama',   'eNama',   nama === '' ? 'Nama wajib diisi.' : (nama.length < 3 ? 'Nama minimal 3 karakter.' : (/\d/.test(nama) ? 'Nama tidak boleh mengandung angka.' : ''))],
    ['email',  'eEmail',  email === '' ? 'Email wajib diisi.' : (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) ? 'Format email salah. Contoh: nama@email.com' : '')],
    ['telp',   'eTelp',   telp === '' ? 'Nomor telepon wajib diisi.' : (!/^(\+62|62|0)8[1-9][0-9]{7,10}$/.test(telp) ? 'Nomor telepon harus diawali 08 / +62 8 dan 10-13 digit.' : '')],
    ['tujuan', 'eTujuan', tujuan === '' ? 'Pilih salah satu destinasi.' : ''],
    ['tanggal','eTanggal',tanggal === '' ? 'Tanggal kunjungan wajib diisi.' : (tanggal < hariIni ? 'Tanggal tidak boleh sebelum hari ini.' : '')],
    ['jumlah', 'eJumlah', isNaN(jumlah) ? 'Jumlah wajib diisi.' : ((jumlah < 1 || jumlah > 50) ? 'Jumlah pengunjung harus 1 sampai 50.' : '')]
  ];

  let valid = true, fokus = null;
  for (let i = 0; i < aturan.length; i++) {
    const el = document.getElementById(aturan[i][0]);
    const msg = aturan[i][2];
    document.getElementById(aturan[i][1]).textContent = msg;
    el.classList.toggle('invalid', msg !== '');
    if (msg !== '') { valid = false; if (!fokus) fokus = el; }
  }
  if (fokus) fokus.focus();
  return valid;
}

/* ---------- Event: submit formulir (addEventListener) ---------- */
document.getElementById('formKunjungan').addEventListener('submit', function (e) {
  e.preventDefault();
  if (!validasi()) { notif('Data belum valid. Periksa kolom yang ditandai.', true); return; }
  const d = cariById($('#tujuan').val());
  const jumlah = parseInt($('#jumlah').val(), 10);
  rencana.push({
    nama: $('#nama').val().trim(), email: $('#email').val().trim(), telp: $('#telp').val().trim(),
    destinasi: d.nama, tanggal: $('#tanggal').val(), jumlah: jumlah, total: d.harga * jumlah,
    catatan: $('#catatan').val().trim()
  });
  simpan();
  tampilkanTabel();
  this.reset();
  $('#hitung').text('0/150 karakter');
  hitungEstimasi();
  notif('Rencana kunjungan ke ' + d.nama + ' berhasil disimpan.');
});

document.getElementById('menuBtn').addEventListener('click', function () {
  const buka = document.getElementById('nav').classList.toggle('buka');
  this.setAttribute('aria-expanded', buka);
});

/* ---------- jQuery ready: event & efek ---------- */
$(function () {
  $('#tanggal').attr('min', new Date().toISOString().slice(0, 10));
  muatData();
  tampilkanTabel();

  $('#muatUlang').click(muatData);
  $('#cari').keyup(tampilkan);
  $('#kategori').on('change', tampilkan);
  $('#tujuan, #jumlah').on('change input', hitungEstimasi);
  $('#catatan').keyup(function () { $('#hitung').text($(this).val().length + '/150 karakter'); });
  $('#nav a').click(function () { $('#nav').removeClass('buka'); });

  /* .on() untuk elemen dinamis */
  $('#grid').on('mouseenter', '.card', function () { $(this).addClass('hover'); })
            .on('mouseleave', '.card', function () { $(this).removeClass('hover'); })
            .on('click', '.lihat', function () {
    terpilih = cariById($(this).closest('.card').data('id'));
    $('#dNama').text(terpilih.nama);
    $('#dImg').attr({ src: terpilih.gambar, alt: 'Pemandangan ' + terpilih.nama });
    $('#dInfo').empty()
      .append($('<strong>').text('Lokasi: '), document.createTextNode(terpilih.lokasi), $('<br>'))
      .append($('<strong>').text('Tiket: '), document.createTextNode(rupiah(terpilih.harga)), $('<br>'))
      .append($('<strong>').text('Jam buka: '), document.createTextNode(terpilih.jam));
    $('#dDesk').text(terpilih.deskripsi);
    $('#dFas').empty();
    terpilih.fasilitas.forEach(f => $('#dFas').append($('<li>').text(f)));
    $('#detail').hide().prop('hidden', false).slideDown(300);
    $('html, body').animate({ scrollTop: $('#detail').offset().top - 70 }, 300);
  });

  $('#tutup').click(function () { $('#detail').slideUp(200); });

  $('#dPilih').click(function () {
    $('#tujuan').val(terpilih.id);
    hitungEstimasi();
    $('html, body').animate({ scrollTop: $('#rencana').offset().top - 70 }, 300);
    $('#nama').focus();
  });

  /* hapus data: .on() + .fadeOut() + .remove() */
  $('#isiTabel').on('click', '.hapus', function () {
    const idx = Number($(this).data('index'));
    const $baris = $(this).closest('tr');
    if (!confirm('Hapus rencana "' + rencana[idx].nama + '"?')) return;
    rencana.splice(idx, 1);
    simpan();
    $baris.fadeOut(250, function () { $(this).remove(); tampilkanTabel(); });
    notif('Rencana kunjungan dihapus.');
  });
});
