const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const session = require("express-session");
const passport = require("passport");
const GoogleStrategy = require("passport-google-oauth20").Strategy;

const Event = require("./models/Event");
const Lead = require("./models/Lead");
const scrapeEvents = require("./scraper/scraper");

const app = express();
// app.use(cors());
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Session middleware
app.use(session({
  secret: "secret",
  resave: false,
  saveUninitialized: false,
  cookie:{
    httpOnly:true,
  },
}));
app.use(passport.initialize());
app.use(passport.session());

// Serialize user into session
passport.serializeUser((user, done) => {
  done(null, user);
});
passport.deserializeUser((user, done) => {
  done(null, user);
});

passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: "http://localhost:5000/auth/google/callback"
  },
  function(accessToken, refreshToken, profile, done) {
    return done(null, { id: profile.id, email: profile.emails[0].value, name: profile.displayName });
  }
));

//mongoose connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

app.get("/", (req, res) => {
  res.send("Sydney Events API Running");
});

app.get("/scrape", async (req, res) => {
  await scrapeEvents();
  res.send("Scraping done");
});

//All events api
app.get("/api/events", async (req, res) => {
  try {
    const events = await Event.find().sort({ createdAt: -1 });
    res.json(events);
  } catch (err) {
    res.status(500).json({ message: "Error fetching events" });
  }
});

//Email collection API lead.js file api
app.post("/api/lead", async (req, res) => {
  //   console.log("Incoming body:", req.body);

  try {
    const { email, consent, eventId } = req.body;
    const newLead = await Lead.create({ email, consent, eventId });
    // console.log("Saved lead:", newLead);
    res.json({ message: "Saved successfully", data: newLead });
  } catch (err) {
    console.log("FULL ERROR:", err);
    res.status(500).json({ message: "Error saving lead", error: err.message });
  }
});

// Login
app.get("/auth/google", passport.authenticate("google", { scope: ["profile", "email"] }));

// Callback
app.get("/auth/google/callback",
  passport.authenticate("google", { failureRedirect: "/" }),
  (req, res) => { res.redirect("http://localhost:5173/dashboard"); }  // Frontend URL
);

// Logout
app.get("/auth/logout", (req, res) => {
  req.logout(() => { res.redirect("/"); });
});

// Middleware to protect routes
function isLoggedIn(req, res, next) {
  if (req.isAuthenticated()) return next();
  res.status(401).json({ message: "Unauthorized" });
}

// Protected dashboard API
app.get("/api/admin/events", isLoggedIn, async (req, res) => {
  const { page = 1, limit = 10, city, keyword } = req.query;

  let filter = {};

  if (city) filter.city = city;
  if (keyword) filter.title = { $regex: keyword, $options: "i" };

  const events = await Event.find(filter)
    .skip((page - 1) * limit)
    .limit(parseInt(limit))
    .sort({ createdAt: -1 });

  const total = await Event.countDocuments(filter);

  res.json({
    events,
    total,
    totalPages: Math.ceil(total / limit),
  });
});

//imported route
app.patch("/api/admin/events/:id/import", isLoggedIn, async (req, res) => {
  try {
    const updatedEvent = await Event.findByIdAndUpdate(
      req.params.id,
      { status: "imported" },
      { new: true }
    );

    res.json(updatedEvent);
  } catch (err) {
    res.status(500).json({ message: "Error updating event" });
  }
});


app.listen(5000, () => {
  console.log("Server running on port 5000");
});
