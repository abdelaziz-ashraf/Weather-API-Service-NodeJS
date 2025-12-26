const joi = require('joi');

function registerValidation(obj) {
    const schema = joi.object({
        name: joi.string().required(),
        email: joi.string().required().email(),
        password: joi.string().required().min(8)
    });
    return schema.validate(obj);
}

function loginValidation(obj) {
    const schema = joi.object({
        email: joi.string().required().email(),
        password: joi.string().required().min(8)
    });
    return schema.validate(obj);
}

module.exports = {
    registerValidation,
    loginValidation
};