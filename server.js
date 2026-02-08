// imports
const express = require("express") //importing express package
const app = express() // creates a express application
const dotenv = require("dotenv").config() //this allows me to use my .env values in this file
const mongoose = require("mongoose")
const morgan = require('morgan')

// import controllers
const instructorRoutes = require("./controllers/instructors")
const courseRoutes = require("./controllers/courses")

// middleware
app.use(express.static('public')) // my app will serve all static files from public folder
app.use(express.urlencoded({ extended: false }));
app.use(morgan('dev'))

// database connection
async function connectToDB(){
    try{
        await mongoose.connect(process.env.MONGODB_URI)
        console.log("Connected to Database")
    }
    catch(error){
        console.log("Error Occured",error)
    }
}

connectToDB()

// Routes
app.get("/", (req, res) => {
    res.render("home.ejs")
})

app.use('/instructors', instructorRoutes)
app.use('/courses', courseRoutes)

// Start server
const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
})










app.listen(3000,()=>{
    console.log('App is working')
}) // Listen on Port 3000



