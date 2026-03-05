var express = require('express');
var router = express.Router();

let { dataRole, dataUser } = require('../utils/data2');

// GET ALL USERS
router.get('/', function(req,res){
    res.json(dataUser);
});

// GET USER BY USERNAME
router.get('/:username', function(req,res){

    let user = dataUser.find(u => u.username == req.params.username);

    if(!user){
        return res.status(404).json({message:"USER NOT FOUND"});
    }

    res.json(user);
});

// CREATE USER
router.post('/', function(req,res){

    let role = dataRole.find(r => r.id == req.body.roleId);

    if(!role){
        return res.status(404).json({message:"ROLE NOT FOUND"});
    }

    let newUser = {
        username: req.body.username,
        password: req.body.password,
        email: req.body.email,
        fullName: req.body.fullName,
        avatarUrl: req.body.avatarUrl,
        status: true,
        loginCount: 0,
        role: role,
        creationAt: new Date(),
        updatedAt: new Date()
    };

    dataUser.push(newUser);

    res.json(newUser);
});

// UPDATE USER
router.put('/:username', function(req,res){

    let user = dataUser.find(u => u.username == req.params.username);

    if(!user){
        return res.status(404).json({message:"USER NOT FOUND"});
    }

    if(req.body.password) user.password = req.body.password;
    if(req.body.email) user.email = req.body.email;
    if(req.body.fullName) user.fullName = req.body.fullName;
    if(req.body.avatarUrl) user.avatarUrl = req.body.avatarUrl;

    if(req.body.roleId){
        let role = dataRole.find(r => r.id == req.body.roleId);
        if(role) user.role = role;
    }

    user.updatedAt = new Date();

    res.json(user);
});

// DELETE USER
router.delete('/:username', function(req,res){

    let index = dataUser.findIndex(u => u.username == req.params.username);

    if(index === -1){
        return res.status(404).json({message:"USER NOT FOUND"});
    }

    let deletedUser = dataUser.splice(index,1);

    res.json(deletedUser);
});

module.exports = router;