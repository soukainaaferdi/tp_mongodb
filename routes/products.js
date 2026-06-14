const express = require('express');
const router = express.Router();


router.get('/', async (req, res) => {
    const produits = await global.db.collection('products').find().toArray();
    res.json(produits);
});


router.get('/:id', async (req, res) => {
    const produit = await global.db.collection('products').findOne({
        _id: new global.ObjectId(req.params.id)
    });

    res.json(produit);
});


router.post('/', async (req, res) => {
    const result = await global.db.collection('products').insertOne(req.body);
    res.json(result);
});


router.put('/:id', async (req, res) => {
    const result = await global.db.collection('products').updateOne(
        { _id: new global.ObjectId(req.params.id) },
        { $set: req.body }
    );

    res.json(result);
});

router.delete('/:id', async (req, res) => {
    const result = await global.db.collection('products').deleteOne({
        _id: new global.ObjectId(req.params.id)
    });

    res.json(result);
});

module.exports = router;