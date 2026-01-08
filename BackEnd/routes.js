const { createJwt } = require("./Authorization/createJwt.js");
const verifyJwt = require("./Authorization/verifyJwt.js");

function routes(app) {
  const ROLES = ["superAdmin", "manager", "employee", "viewer"];

  function validateEmail(email) {
    let isExist = false;
    // Chek if email exist s in DB
    const password = "12345";
    return !isExist ? password : false;
  }

  // Middleware for Authentication
  const authenticateJWT = (req, res, next) => {
    const authHeader = req.headers.authorization;
    console.log(authHeader, "authHeader");
    const response = verifyJwt(authHeader);
    console.log(response, "response");
    response.valid ? next() : res.json(response);
  };

  // Middleware for Role
  const roleCheck = (req, res, next) => {
    const roleHeader = req.headers.role;
  };

  // Login Route
  app.get("/login", (req, res) => {
    res.send("Login Page");
  });

  
  // Api for Login Authentication
  app.post("/login", (req, res) => {
    console.log(req.body);
    let token;
    let role;
    if (validateEmail(req.body.email) == req.body.password) {
      // create JWT
      token = createJwt(req.body, "60s");

      //fetch the role of the user
      role = "viewer";
    } else {
      res.json({
        status: "Wrond Credentials!",
      });
    }
    res.json({
      status: "Success !",
      token,
      role,
    });
  });


  app.get("/data", authenticateJWT, (req, res) => {
    res.send("passed JWT");
  });
}

module.exports = routes;
