const express = require('express');
const router = express.Router();

const rke143Data = require('../data/nodejs.json');

router.post('/', (req, res) => {
  const { name, code, nimi, kood } = req.body;

  const checkName = name ?? nimi;
  const checkCode = code ?? kood;

  if (checkName === 'rke' && String(checkCode) === '143') {
    return res.status(200).json({ rke143Data });
  }

  return res.status(401).json({ message: 'invalid credentials' });
});

module.exports = router;
