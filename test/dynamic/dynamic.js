const express = require('express');
const router = express.Router();
const { getDynamicData, getFormConfigData_01, getFormConfigData_02 } = require('../../models/dynamic.js');
const { get } = require('../token/token');

router.get('/dt',async function(req, res, next) {
    const data = getDynamicData();
    res.json({ code: 200,status: true, message: 'sucess',data:{data} });
});


router.get('/form',async function(req, res, next) {
    let data;
    const params = req.query;
    //console.log(params);
    if( params.type === "normal"){
        data = getFormConfigData_01();
    }else{
        data = getFormConfigData_02();
    }
    res.json({ code: 200,status: true, message: 'sucess',data:{data} });
})

router.get('/lyc',async function(req, res, next) {
    const data = getDynamicData();
    res.json({ code: 200,status: true, message: 'sucess',data:{data} });


})
module.exports = router;                                  