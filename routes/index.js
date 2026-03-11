const express = require('express');
const router = express.Router();




/* GET home page. */
router.get('/', function(req, res, next) {
  res.json( { message: "Hello Sega" } );
});




module.exports = router;
