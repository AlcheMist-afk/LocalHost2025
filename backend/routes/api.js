const express = require('express');
const router = express.Router();

router.get('/hello', (req, res) => {
  res.json({ message: "Hello from backend!" });
});

router.post('/echo', (req, res) => {
  res.json({ received: req.body });
});

module.exports = router;
