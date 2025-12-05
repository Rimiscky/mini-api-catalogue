const express = require('express');
const router = express.Router();
const fs = require('fs').promises;
const path = require('path');

const CATEGORIES_FILE = path.join(__dirname, '../data/categories.json');

// GET /api/categories - Récupérer toutes les catégories
router.get('/', async (req, res, next) => {
  try {
    const data = await fs.readFile(CATEGORIES_FILE, 'utf8');
    res.json(JSON.parse(data));
  } catch (err) {
    next(err);
  }
});

// GET /api/categories/:id - Récupérer une catégorie par ID
router.get('/:id', async (req, res, next) => {
  try {
    const categories = JSON.parse(await fs.readFile(CATEGORIES_FILE, 'utf8'));
    const category = categories.find(c => c.id === parseInt(req.params.id));
    
    if (!category) {
      return res.status(404).json({ error: 'Catégorie non trouvée' });
    }
    
    res.json(category);
  } catch (err) {
    next(err);
  }
});

// POST /api/categories - Créer une nouvelle catégorie
router.post('/', async (req, res, next) => {
  try {
    const { name, description } = req.body;
    
    if (!name || !description) {
      return res.status(400).json({ error: 'Le nom et la description sont requis' });
    }
    
    const categories = JSON.parse(await fs.readFile(CATEGORIES_FILE, 'utf8'));
    const newCategory = {
      id: categories.length > 0 ? Math.max(...categories.map(c => c.id)) + 1 : 1,
      name,
      description
    };
    
    categories.push(newCategory);
    await fs.writeFile(CATEGORIES_FILE, JSON.stringify(categories, null, 2));
    
    res.status(201).json(newCategory);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
