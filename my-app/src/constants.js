const categories = [
  { name: "Áo", prefix: "Ao", styles: ["Đi làm", "Thanh lịch", "Retro"] },
  { name: "Quần", prefix: "Quan", styles: ["Năng động", "Vintage", "Công sở"] },
  { name: "Váy", prefix: "Vay", styles: ["Dịu dàng", "Dự tiệc", "Hàn Quốc"] },
  { name: "Giày", prefix: "Giay", styles: ["Thể thao", "Cao gót", "Boots"] },
  { name: "Túi", prefix: "Tui", styles: ["Đeo chéo", "Tote", "Mini bag"] },
  { name: "Phụ kiện", prefix: "PK", styles: ["Trang sức", "Kính", "Mũ"] },
];

const products = [];

for (let i = 1; i <= 500; i++) {
  const cat = categories[i % categories.length];
  const name = `${cat.name} mẫu ${i}`;
  const price = Math.floor(Math.random() * 450000 + 50000);
  const discount = [10, 20, 30, 40, 50][i % 5];
  const image = `https://via.placeholder.com/300x400?text=${encodeURIComponent(name)}`;
  const desc = `Sản phẩm ${name} chất liệu cao cấp, phù hợp với nhiều phong cách thời trang.`;
  const styleTags = cat.styles.slice(0, 2);

  products.push({
    id: i,
    name,
    price,
    discount,
    image,
    category: cat.name,
    desc,
    styleTags,
  });
}

export default products;
