const User = require('../models/User');
const asyncHandler = require('express-async-handler');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { loginValidation, registerValidation } = require('../validations/auth-validation');


module.exports.register = asyncHandler(async (req, res) => {

    const {error} = registerValidation(req.body);
    if(error) {
        return res.status(400).json({ message: error.details[0].message });
    }

    const isExistingUser = await User.findOne({ email: req.body.email });
    if(isExistingUser) {
        return res.status(400).json({ message: 'User already exists' });
    }

    let user = new User({ 
        name: req.body.name,
        email: req.body.email,
        password: await bcrypt.hash(req.body.password, 10),
    })
    await user.save(); 

    return res.status(201).json({ message: 'User registered successfully, you can now login' });
});

module.exports.login = asyncHandler( async (req, res) => {
    const user = await User.findOne({ email: req.body.email });
    if(!user) {
        return res.status(400).json({ message: 'Invalid email or password' });
    }

    const isPasswordMatch = await bcrypt.compare(req.body.password, user.password);
    if(!isPasswordMatch) {
        return res.status(400).json({ message: 'Invalid email or password' });
    }

    const token = jwt.sign({ id: user._id, email: user.email }, process.env.JWT_SECRET, { expiresIn: '1d' });
    return res.status(200).json({ message: 'Login successful', user: { name: user.name, token } });
});