const express = require('express');
const router = express.Router();


router.get('/', async (req, res) => {
    const orders = await global.db.collection('orders').find().toArray();
    res.json(orders);
});


router.get('/:id', async (req, res) => {
    const order = await global.db.collection('orders').findOne({
        _id: new global.ObjectId(req.params.id)
    });

    res.json(order);
});


router.post('/', async (req, res) => {
    const result = await global.db.collection('orders').insertOne(req.body);
    res.json(result);
});


router.put('/:id', async (req, res) => {
    const result = await global.db.collection('orders').updateOne(
        { _id: new global.ObjectId(req.params.id) },
        { $set: req.body }
    );

    res.json(result);
});


router.delete('/:id', async (req, res) => {
    const result = await global.db.collection('orders').deleteOne({
        _id: new global.ObjectId(req.params.id)
    });

    res.json(result);
});

module.exports = router;