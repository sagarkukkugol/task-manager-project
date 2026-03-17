const express = require("express")
const router = express.Router()

const Contact = require("../models/Contact")

const nodemailer = require("nodemailer")

router.post("/", async (req,res)=>{

const {name,email,message} = req.body

const contact = new Contact({name,email,message})

await contact.save()

const transporter = nodemailer.createTransport({

service:"gmail",

auth:{
user:"prathammpatil007@gmail.com",
pass:"chca frea rpch jlvm"
}

})

const mailOptions = {

from:email,

to:"prathammpatil007@gmail.com",

subject:`Portfolio Contact from ${name}`,

text:`Name: ${name}
Email: ${email}

Message:
${message}`

}

await transporter.sendMail(mailOptions)

res.json({message:"Email sent and message stored"})

})

module.exports = router