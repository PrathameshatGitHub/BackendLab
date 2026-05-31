const { PrismaClient } = require('@prisma/client');
const { uploadToSupabase } = require('../middleware/upload');
const prisma = new PrismaClient();

const createProduct = async (req, res) => {
  try {
    const { title, description, price, stock, category } = req.body;
    const vendorId = req.user.id;

    let imageUrl = null;
    if (req.file) {
      imageUrl = await uploadToSupabase(req.file);
    }

    const product = await prisma.product.create({
      data: {
        title,
        description,
        price: parseFloat(price),
        stock: parseInt(stock),
        category,
        imageUrl,
        vendorId
      }
    });

    res.status(201).json({ message: 'Product created', product });
  } catch (error) {
    console.error('Create product error:', error);
    res.status(500).json({ error: 'Failed to create product' });
  }
};

const getMyProducts = async (req, res) => {
  try {
    const products = await prisma.product.findMany({
      where: { vendorId: req.user.id },
      orderBy: { createdAt: 'desc' }
    });
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch products' });
  }
};

const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, price, stock, category } = req.body;
    const vendorId = req.user.id;

    const existing = await prisma.product.findFirst({
      where: { id, vendorId }
    });

    if (!existing) {
      return res.status(404).json({ error: 'Product not found or unauthorized' });
    }

    let imageUrl = existing.imageUrl;
    if (req.file) {
      imageUrl = await uploadToSupabase(req.file);
    }

    const product = await prisma.product.update({
      where: { id },
      data: {
        title,
        description,
        price: price ? parseFloat(price) : undefined,
        stock: stock ? parseInt(stock) : undefined,
        category,
        imageUrl
      }
    });

    res.json({ message: 'Product updated', product });
  } catch (error) {
    console.error('Update product error:', error);
    res.status(500).json({ error: 'Failed to update product' });
  }
};

const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const vendorId = req.user.id;

    const existing = await prisma.product.findFirst({
      where: { id, vendorId }
    });

    if (!existing) {
      return res.status(404).json({ error: 'Product not found or unauthorized' });
    }

    await prisma.product.delete({ where: { id } });
    res.json({ message: 'Product deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete product' });
  }
};

module.exports = { createProduct, getMyProducts, updateProduct, deleteProduct };