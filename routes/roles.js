var express = require('express');
var router = express.Router();

let { dataRole, dataUser } = require('../utils/data2');

// GET ALL ROLES
router.get('/', function(req, res) {
    res.json(dataRole);
});

// GET USERS IN ROLE
router.get('/:id/users', function(req, res) {

    let role = dataRole.find(e => e.id == req.params.id);

    if(!role){
        return res.status(404).json({message: "ROLE NOT FOUND"});
    }

    let users = dataUser.filter(u => u.role.id == req.params.id);

    res.json(users);
});

// GET ROLE BY ID
router.get('/:id', function(req, res) {

    let role = dataRole.find(e => e.id == req.params.id);

    if(!role){
        return res.status(404).json({message: "ROLE NOT FOUND"});
    }

    res.json(role);
});

// CREATE ROLE
router.post('/', function(req, res){

    let newRole = {
        id: "r" + (dataRole.length + 1),
        name: req.body.name,
        description: req.body.description,
        creationAt: new Date(),
        updatedAt: new Date()
    }

    dataRole.push(newRole);

    res.json(newRole);
});

// UPDATE ROLE
router.put('/:id', function(req,res){

    let role = dataRole.find(e => e.id == req.params.id);

    if(!role){
        return res.status(404).json({message:"ROLE NOT FOUND"});
    }

    if(req.body.name) role.name = req.body.name;
    if(req.body.description) role.description = req.body.description;

    role.updatedAt = new Date();

    res.json(role);
});

// DELETE ROLE
router.delete('/:id', function(req,res){

    let index = dataRole.findIndex(e => e.id == req.params.id);

    if(index === -1){
        return res.status(404).json({message:"ROLE NOT FOUND"});
    }

    let deletedRole = dataRole.splice(index,1);

    res.json(deletedRole);
});

module.exports = router;