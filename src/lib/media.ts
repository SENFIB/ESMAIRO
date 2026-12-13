import type { CategoryKey, Template } from "./catalog";

/**
 * Real photography per business category (Pexels CDN URLs).
 * Templates pick three images, rotated by their position in the category,
 * so no two templates show the same hero/gallery combination.
 */
export const CATEGORY_IMAGES: Record<CategoryKey, string[]> = {
  medical: [
    "https://images.pexels.com/photos/5355920/pexels-photo-5355920.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    "https://images.pexels.com/photos/34007082/pexels-photo-34007082.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    "https://images.pexels.com/photos/6627838/pexels-photo-6627838.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  ],
  gaming: [
    "https://images.pexels.com/photos/9072394/pexels-photo-9072394.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    "https://images.pexels.com/photos/3165335/pexels-photo-3165335.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    "https://images.pexels.com/photos/9072216/pexels-photo-9072216.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  ],
  supermarket: [
    "https://images.pexels.com/photos/264636/pexels-photo-264636.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    "https://images.pexels.com/photos/12963520/pexels-photo-12963520.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    "https://images.pexels.com/photos/11703475/pexels-photo-11703475.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  ],
  restaurant: [
    "https://images.pexels.com/photos/6327536/pexels-photo-6327536.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    "https://images.pexels.com/photos/12181619/pexels-photo-12181619.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    "https://images.pexels.com/photos/17527769/pexels-photo-17527769.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  ],
  mechanic: [
    "https://images.pexels.com/photos/33814734/pexels-photo-33814734.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    "https://images.pexels.com/photos/34337558/pexels-photo-34337558.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    "https://images.pexels.com/photos/474/black-and-white-car-vehicle-vintage.jpg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  ],
  salon: [
    "https://images.pexels.com/photos/7195809/pexels-photo-7195809.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    "https://images.pexels.com/photos/7195805/pexels-photo-7195805.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    "https://images.pexels.com/photos/7195811/pexels-photo-7195811.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  ],
  fashion: [
    "https://images.pexels.com/photos/11911863/pexels-photo-11911863.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    "https://images.pexels.com/photos/9594684/pexels-photo-9594684.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    "https://images.pexels.com/photos/8581033/pexels-photo-8581033.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  ],
  services: [
    "https://images.pexels.com/photos/7709259/pexels-photo-7709259.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    "https://images.pexels.com/photos/7709134/pexels-photo-7709134.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    "https://images.pexels.com/photos/7682106/pexels-photo-7682106.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  ],
  news: [
    "https://images.pexels.com/photos/5505690/pexels-photo-5505690.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    "https://images.pexels.com/photos/18287623/pexels-photo-18287623.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    "https://images.pexels.com/photos/17608520/pexels-photo-17608520.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  ],
  store: [
    "https://images.pexels.com/photos/6214388/pexels-photo-6214388.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    "https://images.pexels.com/photos/5717978/pexels-photo-5717978.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    "https://images.pexels.com/photos/7679456/pexels-photo-7679456.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  ],
  herbal: [
    "https://images.pexels.com/photos/40557111/pexels-photo-40557111.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    "https://images.pexels.com/photos/41276493/pexels-photo-41276493.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    "https://images.pexels.com/photos/5480037/pexels-photo-5480037.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  ],
  ash: [
    "https://images.pexels.com/photos/40262785/pexels-photo-40262785.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    "https://images.pexels.com/photos/7157630/pexels-photo-7157630.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    "https://images.pexels.com/photos/7157632/pexels-photo-7157632.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  ],
  fastfood: [
    "https://images.pexels.com/photos/4109132/pexels-photo-4109132.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    "https://images.pexels.com/photos/32524109/pexels-photo-32524109.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    "https://images.pexels.com/photos/4109136/pexels-photo-4109136.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  ],
  greengrocer: [
    "https://images.pexels.com/photos/11831458/pexels-photo-11831458.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    "https://images.pexels.com/photos/15455017/pexels-photo-15455017.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    "https://images.pexels.com/photos/8859968/pexels-photo-8859968.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  ],
  shoes: [
    "https://images.pexels.com/photos/28271086/pexels-photo-28271086.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    "https://images.pexels.com/photos/1020372/pexels-photo-1020372.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    "https://images.pexels.com/photos/13807630/pexels-photo-13807630.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  ],
  mobile: [
    "https://images.pexels.com/photos/11297769/pexels-photo-11297769.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    "https://images.pexels.com/photos/12968298/pexels-photo-12968298.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    "https://images.pexels.com/photos/40898194/pexels-photo-40898194.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  ],
  computer: [
    "https://images.pexels.com/photos/8989524/pexels-photo-8989524.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    "https://images.pexels.com/photos/129205/pexels-photo-129205.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    "https://images.pexels.com/photos/16385070/pexels-photo-16385070.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  ],
  protein: [
    "https://images.pexels.com/photos/14315452/pexels-photo-14315452.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    "https://images.pexels.com/photos/18882519/pexels-photo-18882519.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    "https://images.pexels.com/photos/8251005/pexels-photo-8251005.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  ],
  tech: [
    "https://images.pexels.com/photos/6804547/pexels-photo-6804547.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    "https://images.pexels.com/photos/159674/sackcloth-sackcloth-textured-laptop-ipad-159674.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    "https://images.pexels.com/photos/16888144/pexels-photo-16888144.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  ],
  realestate: [
    "https://images.pexels.com/photos/8482510/pexels-photo-8482510.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    "https://images.pexels.com/photos/19516616/pexels-photo-19516616.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    "https://images.pexels.com/photos/30580640/pexels-photo-30580640.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  ],
};

/** Three images for one template, rotated so templates differ visually. */
export function templateImages(tpl: Template): string[] {
  if (tpl.slug === "footwear-studio") {
    return ["/product-art/studio-runner.svg", "/product-art/studio-derby.svg", "/product-art/studio-trail.svg"];
  }
  const pool = CATEGORY_IMAGES[tpl.category];
  const n = pool.length;
  const offset = Math.abs(tpl.slug.split("").reduce((a, c) => a + c.charCodeAt(0), 0)) % n;
  return Array.from({ length: n }, (_, i) => pool[(offset + i) % n]);
}

export function categoryImage(key: CategoryKey): string {
  return CATEGORY_IMAGES[key][0];
}
