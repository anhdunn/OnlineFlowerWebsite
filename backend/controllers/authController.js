const bcrypt = require('bcrypt');
const authModel = require('../models/authModel');

exports.login = async (req,res)=>{

    try{

        const {email,password} = req.body;

        const user = await authModel.getUserByEmail(email);

        if(!user){
            return res.status(401).json({message:"Email không tồn tại"});
        }

        const isMatch = await bcrypt.compare(password,user.password);

        if(!isMatch){
            return res.status(401).json({message:"Sai mật khẩu"});
        }

        res.json({
            message:"Đăng nhập thành công",
            user:{
                UserID:user.UserID,
                email:user.email,
                role:user.role
            }
        });

    }catch(err){
        res.status(500).send(err.message);
    }

};