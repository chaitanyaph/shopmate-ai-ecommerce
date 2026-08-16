const GRADIENTS = [
  'from-indigo-500 to-violet-500',
  'from-blue-500 to-cyan-500',
  'from-fuchsia-500 to-pink-500',
  'from-emerald-500 to-teal-500',
  'from-amber-500 to-orange-500',
  'from-rose-500 to-red-500',
  'from-sky-500 to-indigo-500',
  'from-violet-500 to-purple-500',
];

const CATEGORY_ICONS: Record<string, string> = {
  laptop: '💻',
  computer: '💻',
  mobile: '📱',
  phone: '📱',
  smartphone: '📱',
  headphone: '🎧',
  earbud: '🎧',
  audio: '🎧',
  camera: '📷',
  watch: '⌚',
  tablet: '📱',
  gaming: '🎮',
  console: '🎮',
  tv: '📺',
  monitor: '🖥️',
  speaker: '🔊',
  shoe: '👟',
  fashion: '👕',
  keyboard: '⌨️',
  mouse: '🖱️',
};

function hashString(seed: string): number {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  }
  return hash;
}

export function gradientForProduct(seed: string | number): string {
  const hash = hashString(String(seed));
  return GRADIENTS[hash % GRADIENTS.length];
}

export function iconForCategory(category?: string, name?: string): string {
  const haystack = `${category ?? ''} ${name ?? ''}`.toLowerCase();
  for (const key of Object.keys(CATEGORY_ICONS)) {
    if (haystack.includes(key)) {
      return CATEGORY_ICONS[key];
    }
  }
  return '🛍️';
}
