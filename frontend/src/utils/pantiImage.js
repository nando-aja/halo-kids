// Foto panti dicocokkan otomatis dengan NAMA PANTI.
// Taruh file di: frontend/public/panti/<nama-panti-slug>.jpg
// Contoh: "Panti Cinta Orang Tua" -> /panti/panti-cinta-orang-tua.jpg
// Ekstensi yang dicoba: jpg, jpeg, png, webp.

const EXTENSIONS = ['jpg', 'jpeg', 'png', 'webp'];
const FALLBACKS = ['/lksa1.jpg', '/lksa2.jpg', '/lksa3.jpg'];

export const slugifyPanti = (name = '') =>
  String(name || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // buang aksen
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

// Daftar kandidat URL; dicoba berurutan sampai ada yang berhasil dimuat.
// Urutan: foto_panti dari backend (jika ada) -> foto sesuai nama -> gambar bawaan (stabil per id).
export const getPantiImageCandidates = (panti = {}) => {
  const slug = slugifyPanti(panti.nama_panti);
  const byName = slug ? EXTENSIONS.map((ext) => `/panti/${slug}.${ext}`) : [];
  const fallback = FALLBACKS[Math.abs(Number(panti.id) || 0) % FALLBACKS.length];

  return [
    ...(panti.foto_panti ? [panti.foto_panti] : []),
    ...byName,
    fallback,
  ];
};

// Dipakai pada onError <img>: pindah ke kandidat berikutnya.
export const handlePantiImageError = (event, candidates = []) => {
  if (!Array.isArray(candidates) || candidates.length === 0) return;

  const img = event.currentTarget;
  const next = Number(img.dataset.idx || 0) + 1;

  if (next < candidates.length) {
    img.dataset.idx = String(next);
    img.src = candidates[next];
  }
};
