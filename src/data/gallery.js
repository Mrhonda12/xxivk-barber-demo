// ============================================================
//  Gallery — work showcase + before/after transformations
//  Photos use Unsplash (auto-falls back to a branded tile if a
//  URL is unavailable). Replace `src` values with your own shots.
// ============================================================

const u = (id, w = 900) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`

export const galleryFilters = [
  { id: 'all', label: 'All Work' },
  { id: 'fade', label: 'Fades & Cuts' },
  { id: 'beard', label: 'Beards & Shaves' },
  { id: 'color', label: 'Color & Style' },
]

export const galleryItems = [
  { id: 'g1', category: 'fade', label: 'Mid Skin Fade', size: 'tall', src: u('photo-1503951914875-452162b0f3f1', 800) },
  { id: 'g2', category: 'beard', label: 'Beard Sculpt', size: 'wide', src: u('photo-1521590832167-7bcbfaa6381f', 1100) },
  { id: 'g3', category: 'fade', label: 'Textured Crop', size: 'std', src: u('photo-1599351431202-1e0f0137899a', 800) },
  { id: 'g4', category: 'color', label: 'Balayage Blend', size: 'std', src: u('photo-1560869713-7d0a29430803', 800) },
  { id: 'g5', category: 'beard', label: 'Hot Towel Shave', size: 'tall', src: u('photo-1605497788044-5a32c7078486', 800) },
  { id: 'g6', category: 'fade', label: 'Classic Pompadour', size: 'std', src: u('photo-1622286342621-4bd786c2447c', 800) },
  { id: 'g7', category: 'color', label: 'Platinum Lift', size: 'wide', src: u('photo-1562004760-acb5df9a3f0a', 1100) },
  { id: 'g8', category: 'fade', label: 'Burst Fade Design', size: 'std', src: u('photo-1585747860715-2ba37e788b70', 800) },
  { id: 'g9', category: 'beard', label: 'Line-Up Detail', size: 'std', src: u('photo-1503443207922-dff7d543fd0e', 800) },
  { id: 'g10', category: 'color', label: 'Event Styling', size: 'tall', src: u('photo-1492106087820-71f1a00d2b11', 800) },
  { id: 'g11', category: 'fade', label: 'Low Taper', size: 'std', src: u('photo-1580618672591-eb180b1a973f', 800) },
  { id: 'g12', category: 'beard', label: 'Full Beard Trim', size: 'wide', src: u('photo-1593702275687-f8b402bf1fb5', 1100) },
]

export const transformations = [
  {
    id: 't1',
    label: 'Grown-Out to Skin Fade',
    before: u('photo-1517841905240-472988babdf9', 700),
    after: u('photo-1503951914875-452162b0f3f1', 700),
  },
  {
    id: 't2',
    label: 'Beard Reshape & Color',
    before: u('photo-1500648767791-00dcc994a43e', 700),
    after: u('photo-1521590832167-7bcbfaa6381f', 700),
  },
  {
    id: 't3',
    label: 'Dark to Dimensional Balayage',
    before: u('photo-1534528741775-53994a69daeb', 700),
    after: u('photo-1560869713-7d0a29430803', 700),
  },
]
