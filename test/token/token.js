const express = require('express');
const router = express.Router();
const { generateToken } = require('../../models/token.js');
const { verifyToken } = require('../../models/token.js');

router.post('/', async function(req, res, next) {
   const tokenRaw = generateToken(req.body);
   const token = tokenRaw.split(" ")[1];
   res.json({ code: 200,status: true, message: 'sucess',data:{token} });
});

router.get('/verify', function(req, res, next) {
  verifyToken(req, res, next)
  res.json({ code: 200,status: true, message: 'sucess'});
});


module.exports = router;

