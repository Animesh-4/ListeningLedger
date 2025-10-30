const express = require('express');
const router = express.Router();
const Mention = require('../models/mention.model');

router.get('/', async (req, res) => {
  try {
    const mentions = await Mention.find().sort({ createdAt: -1 });
    res.json(mentions);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

router.post('/', async (req, res) => {
  try {
    const { text } = req.body;

    const newMention = new Mention({
      text: text,
    });

    const mention = await newMention.save();
    res.json(mention); 
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;