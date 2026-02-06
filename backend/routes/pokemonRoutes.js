const express = require('express');
const router = express.Router();
const Pokemon = require("../models/Pokemon");

router.post('/api', async (req, res) => {
  try {
    const pokemon = await Pokemon.create(req.body);
    res.status(201).json(pokemon);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
