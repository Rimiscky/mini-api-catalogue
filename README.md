# Mini API Catalogue

Une API REST simple pour gérer un catalogue de produits et de catégories.

## Installation

1. Cloner le dépôt :
   ```bash
   git clone <url-du-depot>
   cd mini-api-catalogue
   ```

2. Installer les dépendances :
   ```bash
   npm install
   ```

3. Démarrer le serveur :
   ```bash
   npm run dev  # Pour le développement avec rechargement automatique
   # ou
   npm start    # Pour la production
   ```

## Endpoints

### Catégories

- `GET /api/categories` - Récupérer toutes les catégories
- `GET /api/categories/:id` - Récupérer une catégorie par son ID
- `POST /api/categories` - Créer une nouvelle catégorie
  - Body (JSON) : `{ "name": "string", "description": "string" }`

### Produits

- `GET /api/products` - Récupérer tous les produits
- `GET /api/products/:id` - Récupérer un produit par son ID
- `POST /api/products` - Créer un nouveau produit
  - Body (JSON) : 
    ```json
    {
      "name": "string",
      "description": "string",
      "price": number,
      "categoryId": number,
      "stock": number
    }
    ```
- `PUT /api/products/:id` - Mettre à jour un produit
- `DELETE /api/products/:id` - Supprimer un produit

## Structure des données

### Catégorie
```json
{
  "id": 1,
  "name": "Électronique",
  "description": "Appareils électroniques et accessoires"
}
```

### Produit
```json
{
  "id": 1,
  "name": "Smartphone X",
  "description": "Dernier modèle de smartphone",
  "price": 899.99,
  "categoryId": 1,
  "stock": 50
}
```

## Tests

Pour lancer les tests Python (si disponibles) :
```bash
python test.py
```

## Contribution

1. Créer une branche : `git checkout -b feature/nouvelle-fonctionnalite`
2. Faire un commit des modifications : `git commit -m 'Ajout d\'une nouvelle fonctionnalité'`
3. Pousser les changements : `git push origin feature/nouvelle-fonctionnalite`
4. Créer une Pull Request

## Licence

MIT
