const express = require('express');
const router = express.Router();
const { Article } = require('../../models');
const { Op } = require("sequelize");
const { NotFoundError,sucessResponse,failureResponse } =  require('../../utils/response');
const article = require('../../models/article');




router.get('/:id',async function(req, res, next) {
    try{
        const article = await getArticle(req);
        sucessResponse(res, 'sucess', {article});
        
    }  
    catch(err){
        failureResponse(res, err);
    }
})

router.get('/',async function(req, res, next) {
    try{
        const query = req.query;
        const pageSize = Math.abs(Number(query.pageSize)) || 10;
        const page = Math.abs(Number(query.page)) || query.page || 1;
        const offset = (page - 1) * pageSize;

        const condition = { 
            order:[[ "id", "DESC" ]],
            offset: offset,
            limit: pageSize
        }
        if(query.title){
            condition.where = { title: { [Op.like]: `%${query.title}%` } }
        }
        const { count , rows } = await Article.findAndCountAll(condition);
        
        sucessResponse(res, 'sucess', {articles:rows,pagination:{total: count,page,pageSize}});

    }
    catch(err){
        failureResponse(res, err);
    }
})

router.post('',async function(req, res, next) {
    try{
        const body = {
            title: req.body.title,
            content: req.body.content
        }
        const article = await Article.create(body);
        sucessResponse(res, 'sucess', {article},201);
    }
    catch(err){
        failureResponse(res, err);
    }
})

router.put('/:id',async function(req, res, next) {
    try{
        const article = await getArticle(req);
        const body = {
            title: req.body.title,
            content: req.body.content
        }
        await article.update(body);
        sucessResponse(res, 'sucess', {article});
    }
    catch(err){
        failureResponse(res, err);
    }
})
            

async function getArticle(req) {
    const { id } = req.params;
    const article = await Article.findByPk(id);
    if (!article){
        throw new NotFoundError(`ID: ${id} not found`);
    }
    return article;
}

module.exports = router;

