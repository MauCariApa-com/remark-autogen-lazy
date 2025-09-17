// src/utils/remark-autogen-lazy.mjs

/**
 * Plugin Remark untuk menambahkan loading="lazy"
 * pada semua inline <img> di src/content/posts,
 * kecuali yang menggunakan placeholder {heroImage}.
 */

import { visit } from 'unist-util-visit';

export default function remarkAutogenLazy() {
  return (tree, vfile) => {
    // Ambil path file (bisa absolute atau relative)
    const filePath = vfile.inputPath || vfile.path || '';

    // Hanya jalankan di folder src/content/posts
    if (!filePath.includes('src/content/posts/')) return;

    visit(tree, 'image', (node) => {
      // Pastikan ada URL string
      if (!node.url || typeof node.url !== 'string') return;

      // Lewati jika ini placeholder heroImage
      if (/\{heroImage\}/.test(node.url) || node.alt === 'heroImage') {
        return;
      }

      // Sisipkan loading="lazy" ke hProperties
      node.data = node.data || {};
      node.data.hProperties = {
        ...(node.data.hProperties || {}),
        loading: 'lazy',
      };
    });
  };
}