const express = require("express");
const app = express();
const multer = require("multer");
const {v4:uuidv4} = require('uuid');
const methodOverride = require('method-override');

app.use(methodOverride('_method'));

const port = 3000;


const path = require("path");
app.set("view engine" ,"ejs");

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, "uploads/");
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + "-" + file.originalname);
    }
});

const upload = multer({ storage });

app.set("views" , path.join(__dirname ,"views"));
app.use(express.static(path.join(__dirname ,"public" )));
app.use("/uploads", express.static("uploads"));
app.use(express.urlencoded({extended:true})) // It is an middleware so that express can understand the data submitted from the frontend. 

let posts = [
    {
        id: uuidv4(),
        username : "ApnaCollege",
        content : "I love Coding",
        image :"/images/t4.avif"
    },

    {
        id :uuidv4(),
        username : "Manasi Satpute",
        content : "Computer Engineering student",
        image :"/images/t3.avif"
    },
    {
        id:uuidv4(),
        username : "VIT",
        content : "Engineering College Pune",
        image :"/images/t4.avif"
    },

];

app.get('/posts' ,(req,res)=>{
    res.render("index.ejs" ,{posts});
})

app.get('/posts/new' ,(req , res)=>{
    res.render("new.ejs");
})

app.post("/posts" ,upload.single("image"),(req , res)=>{
    let {username , content} = req.body;
    const image ="/uploads/" + req.file.filename;
    const id = uuidv4();
    posts.push({id,username , content , image});
    res.redirect("/posts")

})

app.get("/posts/:id" ,(req , res)=>{
    let {id} = req.params;
    console.log(id);
    let post = posts.find((p) => id === p.id);
    res.render("show.ejs" ,{post});

});

app.patch("/posts/:id" , (req , res)=>{
    let {id} = req.params;
    let newContent = req.body.content;
    let post = posts.find((p) => id === p.id);
    post.content= newContent;
    res.redirect("/posts");
})

app.get("/posts/:id/edit" , (req ,res)=>{
    let {id} = req.params;
    let post = posts.find((p) => id === p.id);
    res.render("edit.ejs" ,{post});
})

app.delete("/posts/:id" ,(req,res)=>{
    let {id } = req.params;
    posts = posts.filter((p) => id !==p.id);
    res.redirect("/posts");
})
app.listen(port ,()=>{
    console.log(`Listening on the port ${port}`);
})

