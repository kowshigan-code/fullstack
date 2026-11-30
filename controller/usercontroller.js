const User = require('../models/user')

const registerUser = async (req, res) => {
    try{
        const {name, email, password, age} = req.body

        const data = new User({
            name,
            email,
            password,
            age
        })

        await dat.save()
        res.status(200).json({
            message: 'User registered successfully',
             data:data
            })
    }catch(error) {
        res.status(500).json({
            success: false,
            message: 'registration failed',
            data: error
        })
    }
}
module.exports = {registerUser}