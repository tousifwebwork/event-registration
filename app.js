require("dotenv").config();
const express = require("express");
const path = require("path");

const app = express();

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use("/css", express.static(path.join(__dirname, "src")));
app.use("/js", express.static(path.join(__dirname, "public/js")));
app.use("/images", express.static(path.join(__dirname, "images")));

const homeRouter = require("./router/home");
const teamRouter = require("./router/team");
const eventsRouter = require("./router/events");
const registrationRouter = require("./router/registration");
const developerRouter = require("./router/developer");

app.use(homeRouter);
app.use(teamRouter);
app.use(eventsRouter);
app.use(registrationRouter);
app.use(developerRouter);
app.get('/',(req,res)=>{
    res.render('stores/home',{title:"Home"});
})


app.listen(process.env.PORT, () => {
  console.log(`Server -> http://localhost:${process.env.PORT}`);
});
