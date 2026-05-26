const nodemailer = require('nodemailer');

const Tranport = nodemailer.createTransport({
    service :'gmail',
    auth:{
        user:process.env.EMAIL,
        pass:process.env.PASSWORD
    }
})

module.exports = Tranport