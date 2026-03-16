const flowerModel = require('../models/flowerModel');

exports.getAllFlowers = async (req,res)=>{
    try{
        const flowers = await flowerModel.getAllFlowers();
        res.json(flowers);
    }catch(err){
        res.status(500).send(err.message);
    }
};

exports.getFlowerById = async (req,res)=>{
    try{
        const flower = await flowerModel.getFlowerById(req.params.id);
        res.json(flower);
    }catch(err){
        res.status(500).send(err.message);
    }
};

exports.getReviews = async (req,res)=>{
    try{
        const reviews = await flowerModel.getReviewsByFlowerId(req.params.flowerId);
        res.json(reviews);
    }catch(err){
        res.status(500).send(err.message);
    }
};

exports.getCategories = async (req,res)=>{
    try{
        const categories = await flowerModel.getCategories();
        res.json(categories);
    }catch(err){
        res.status(500).send(err.message);
    }
};