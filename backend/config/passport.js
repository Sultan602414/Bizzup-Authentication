const passport = require("passport");
const GoogleStrategy = require("passport-google-oauth20").Strategy;
const jwt = require("jsonwebtoken");
const User = require("../models/User");

// Configure Passport Google OAuth 2.0 Strategy
const configurePassport = () => {
  // Only initialize Google OAuth if real credentials are provided
  const clientID = process.env.GOOGLE_CLIENT_ID;
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET;

  if (clientID && clientSecret && clientID !== "placeholder" && clientSecret !== "placeholder") {
    passport.use(
      new GoogleStrategy(
        {
          clientID,
          clientSecret,
          callbackURL: "/api/auth/google/callback",
          scope: ["profile", "email"],
          proxy: true,
        },
        async (accessToken, refreshToken, profile, done) => {
          try {
            const email = profile.emails[0].value;
            const googleId = profile.id;
            const name = profile.displayName;
            const profilePicture = profile.photos?.[0]?.value || null;

            let user = await User.findOne({
              $or: [{ googleId }, { email }],
            });

            if (user) {
              if (!user.googleId) user.googleId = googleId;
              if (!user.profilePicture && profilePicture) user.profilePicture = profilePicture;
              await user.save();
            } else {
              user = await User.create({
                name, email, googleId, profilePicture, password: null,
              });
            }

            return done(null, user);
          } catch (error) {
            return done(error, null);
          }
        }
      )
    );
    console.log("✅ Google OAuth configured");
  } else {
    console.log("⚠️  Google OAuth skipped (no credentials). Email/password login works fine.");
  }

  // Serialize / Deserialize (needed for passport but we use JWT)
  passport.serializeUser((user, done) => {
    done(null, user._id);
  });

  passport.deserializeUser(async (id, done) => {
    try {
      const user = await User.findById(id);
      done(null, user);
    } catch (error) {
      done(error, null);
    }
  });
};

module.exports = configurePassport;
