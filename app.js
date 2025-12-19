const express = require("express");
const path = require("path");
const data = require("./public/data.json");

const app = express();

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));

function findPlanet(name) {
  return data.find(p => p.name === name);
}

app.get("/", (req, res) => {
  res.render("planet", { planet: findPlanet("Mercury"),color:"#6FAFC8" });
});

app.get("/mercury", (req, res) => {
  res.render("planet", { planet: findPlanet("Mercury"),color:"#6FAFC8" });
});

app.get("/venus", (req, res) => {
  res.render("planet", { planet: findPlanet("Venus"),color: "#E29F58" });
});

app.get("/earth", (req, res) => {
  res.render("planet", { planet: findPlanet("Earth"),color: "#4D54EA" });
});

app.get("/mars", (req, res) => {
  res.render("planet", { planet: findPlanet("Mars"),color: "#FF6A45" });
});

app.get("/jupiter", (req, res) => {
  res.render("planet", { planet: findPlanet("Jupiter"),color: "#DC8E61" });
});

app.get("/saturn", (req, res) => {
  res.render("planet", { planet: findPlanet("Saturn"),color: "#B87D43" });
});

app.get("/uranus", (req, res) => {
  res.render("planet", { planet: findPlanet("Uranus"),color: "#43BBB3" });
});

app.get("/neptune", (req, res) => {
  res.render("planet", { planet: findPlanet("Neptune"),color: "#497EFA" });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
