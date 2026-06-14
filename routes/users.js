const express = require('express');
const router = express.Router();


router.get('/', async (req, res) => {
    const users = await global.db.collection('users').find().toArray();
    res.json(users);
});


router.get('/:id', async (req, res) => {
    const user = await global.db.collection('users').findOne({
        _id: new global.ObjectId(req.params.id)
    });

    res.json(user);
});

router.post('/', async (req, res) => {
    const result = await global.db.collection('users').insertOne(req.body);
    res.json(result);
});

router.put('/:id', async (req, res) => {
    const result = await global.db.collection('users').updateOne(
        { _id: new global.ObjectId(req.params.id) },
        { $set: req.body }
    );

    res.json(result);
});

router.delete('/:id', async (req, res) => {
    const result = await global.db.collection('users').deleteOne({
        _id: new global.ObjectId(req.params.id)
    });

    res.json(result);
});

module.exports = router;