const express = require('express');
const router = express.Router();

const rke143Data = require('../data/nodejs.json');

router.post('/', (req, res) => {
    // Kontroll: peab olema täpselt name="rke" ja code="143"
    const { name, code } = req.body;

    if (name === 'rke' && code === '143') {
        return res.status(200).json({ rke143Data });
    }

    return res.status(401).json({ message: 'invalid credentials' });
});

module.exports = router;
