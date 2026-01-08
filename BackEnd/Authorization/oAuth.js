// const passport = require("passport");
// const GoogleStrategy = require("passport-google-oauth20").Strategy;
// const session = require("express-session");
// const crypto = require("crypto");

// function generateSecretKeyBase64() {
//   return crypto.randomBytes(32).toString("base64");
// }

// function oAuth(app) {
//   app.use(
//     session({
//       secret: generateSecretKeyBase64(),
//       resave: false,
//       saveUninitialized: false,
//       cookie: { secure: process.env.NODE_ENV === "production" },
//     })
//   );

//   // Initialize Passport
//   app.use(passport.initialize());
//   app.use(passport.session());

//   // Configure Google OAuth 2.0 strategy
//   passport.use(
//     new GoogleStrategy(
//       {
//         clientID: process.env.clientID,
//         clientSecret: process.env.clientSecret,
//         callbackURL: "http://localhost:8080/auth/google/callback",
//       },
//       (accessToken, refreshToken, profile, done) => {
//         // In a real app, you'd find or create a user in your database
//         const user = {
//           id: profile.id,
//           displayName: profile.displayName,
//           email: profile.emails[0].value,
//           provider: "google",
//         };
//         return done(null, user);
//       }
//     )
//   );

//   // Serialize user for session
//   passport.serializeUser((user, done) => {
//     done(null, user);
//   });

//   // Deserialize user from session
//   passport.deserializeUser((user, done) => {
//     done(null, user);
//   });

//   app.get(
//     "/auth/google/callback",
//     passport.authenticate("google", { failureRedirect: "/login" }),
//     (req, res) => {
//       // Successful authentication
//       res.redirect("/profile");
//     }
//   );

//   // Middleware to check authentication
//   const isAuthenticated = (req, res, next) => {
//     if (req.isAuthenticated()) {
//       return next();
//     }
//     res.redirect("/login");
//   };

//   // Protected route
//   app.get("/profile", isAuthenticated, (req, res) => {
//     res.json({ user: req.user });
//   });

//   // Logout route
//   app.get("/logout", (req, res) => {
//     req.logout();
//     res.redirect("/");
//   });
// }

// module.exports = oAuth;
