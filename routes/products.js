const express = require('express');
const router = express.Router();
const fs = require('fs').promises;
const path = require('path');

const PRODUCTS_FILE = path.join(__dirname, '../data/products.json');
const CATEGORIES_FILE = path.join(__dirname, '../data/categories.json');

// Middleware pour vérifier si une catégorie existe
const categoryExists = async (req, res, next) => {
  const { categoryId } = req.body;
  if (!categoryId) return next();
  
  try {
    const categories = JSON.parse(await fs.readFile(CATEGORIES_FILE, 'utf8'));
    const category = categories.find(c => c.id === parseInt(categoryId));
    
    if (!category) {
      return res.status(400).json({ error: 'Catégorie non trouvée' });
    }
    
    next();
  } catch (err) {
    next(err);
  }
};

// GET /api/products - Récupérer tous les produits
router.get('/', async (req, res, next) => {
  try {
    const data = await fs.readFile(PRODUCTS_FILE, 'utf8');
    res.json(JSON.parse(data));
  } catch (err) {
    next(err);
  }
});

// GET /api/products/:id - Récupérer un produit par ID
router.get('/:id', async (req, res, next) => {
  try {
    const products = JSON.parse(await fs.readFile(PRODUCTS_FILE, 'utf8'));
    const product = products.find(p => p.id === parseInt(req.params.id));
    
    if (!product) {
      return res.status(404).json({ error: 'Produit non trouvé' });
    }
    
    res.json(product);
  } catch (err) {
    next(err);
  }
});

// POST /api/products - Créer un nouveau produit
router.post('/', categoryExists, async (req, res, next) => {
  try {
    const { name, description, price, categoryId, stock } = req.body;
    
    if (!name || !description || price === undefined || !categoryId || stock === undefined) {
      return res.status(400).json({ 
        error: 'Tous les champs sont requis: name, description, price, categoryId, stock' 
      });
    }
    
    const products = JSON.parse(await fs.readFile(PRODUCTS_FILE, 'utf8'));
    const newProduct = {
      id: products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1,
      name,
      description,
      price: parseFloat(price),
      categoryId: parseInt(categoryId),
      stock: parseInt(stock)
    };
    
    products.push(newProduct);
    await fs.writeFile(PRODUCTS_FILE, JSON.stringify(products, null, 2));
    
    res.status(201).json(newProduct);
  } catch (err) {
    next(err);
  }
});

// PUT /api/products/:id - Mettre à jour un produit
router.put('/:id', categoryExists, async (req, res, next) => {
  try {
    const productId = parseInt(req.params.id);
    const { name, description, price, categoryId, stock } = req.body;
    
    const products = JSON.parse(await fs.readFile(PRODUCTS_FILE, 'utf8'));
    const productIndex = products.findIndex(p => p.id === productId);
    
    if (productIndex === -1) {
      return res.status(404).json({ error: 'Produit non trouvé' });
    }
    
    const updatedProduct = {
      ...products[productIndex],
      ...(name && { name }),
      ...(description && { description }),
      ...(price !== undefined && { price: parseFloat(price) }),
      ...(categoryId && { categoryId: parseInt(categoryId) }),
      ...(stock !== undefined && { stock: parseInt(stock) })
    };
    
    products[productIndex] = updatedProduct;
    await fs.writeFile(PRODUCTS_FILE, JSON.stringify(products, null, 2));
    
    res.json(updatedProduct);
  } catch (err) {
    next(err);
  }
});

// DELETE /api/products/:id - Supprimer un produit
router.delete('/:id', async (req, res, next) => {
  try {
    const productId = parseInt(req.params.id);
    
    const products = JSON.parse(await fs.readFile(PRODUCTS_FILE, 'utf8'));
    const productIndex = products.findIndex(p => p.id === productId);
    
    if (productIndex === -1) {
      return res.status(404).json({ error: 'Produit non trouvé' });
    }
    
    const [deletedProduct] = products.splice(productIndex, 1);
    await fs.writeFile(PRODUCTS_FILE, JSON.stringify(products, null, 2));
    
    res.json({ message: 'Produit supprimé avec succès', product: deletedProduct });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
