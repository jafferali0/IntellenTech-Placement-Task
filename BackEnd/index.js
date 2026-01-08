const express = require("express");
const cors = require("cors");
const routes = require("./routes.js");
const bodyParser = require("body-parser");
const oAuth = require("./Authorization/oAuth.js");
const PORT = 8080;

const app = express();
app.use(cors());
app.use(bodyParser.json());

// root endpoint
app.get("/", (req, res) => {
  res.send("The Server Started Successfully!");
});

// Handle Routes
routes(app);

// //oAuth
// oAuth(app);

// Started the Server code!
app.listen(PORT, (e) => {
  //   console.log(e);
  console.log("Server Started at port: 8080");
  console.log(`Local link : http://localhost:${PORT}`);
});
