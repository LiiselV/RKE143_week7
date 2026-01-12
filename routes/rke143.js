const express = require('express');
const router = express.Router();

const rke143Data = require('../data/nodejs.json');

router.post('/', (req, res) => {
    const { name, code } = req.body;

    // Kontroll: peab olema täpselt name="rke" ja code