const express = require("express");
const app = express();
app.use(express.json());

let products = [
  { id: 1, name: "Beras", price: 15000, stock: 20 },
  { id: 2, name: "Minyak Goreng", price: 18000, stock: 10 }
];

// GET - Tampilkan semua produk
app.get("/products", (req, res) => {
  res.json(products);
});

// POST - Tambah produk baru
app.post("/products", (req, res) => {
  const newProduct = req.body;
  newProduct.id = products.length + 1;
  products.push(newProduct);
  res.json(newProduct);
});

// PUT - Ubah data produk berdasarkan ID
app.put("/products/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = products.findIndex(p => p.id === id);
  if (index !== -1) {
    products[index] = { ...products[index], ...req.body };
    res.json(products[index]);
  } else {
    res.status(404).json({ message: "Produk tidak ditemukan" });
  }
});

// DELETE - Hapus produk berdasarkan ID
app.delete("/products/:id", (req, res) => {
  const id = parseInt(req.params.id);
  products = products.filter(p => p.id !== id);
  res.json({ message: "Produk berhasil dihapus" });
});

app.listen(3000, () => {
  console.log("Server supermarket berjalan di port 3000");
});
