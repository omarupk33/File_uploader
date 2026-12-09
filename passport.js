const bcrypt = require('bcryptjs')
const pkg = require('./lib/prisma.js')
const { prisma } = pkg;
const LocalStrategy = require('passport-local').Strategy


const initialize = (passport)=>{

const customFields = {
  usernameField:'email', passwordField:'password'
}

const authenticateUser = async(email, password, done) => {
      console.log("Strategy working")
      try {

      const member = prisma.user.findUnique({
        where:{email: email}
      })

        
        if (!member) {
          console.log("Incorrect email")
          return done(null, false, { message: "Incorrect email" })
        }

        const isMatch = await bcrypt.compare(password, member.password);

        if (!isMatch) {
          console.log("Incorrect password")
          return done(null, false, { message: "Incorrect password" })
        }
        return done(null, member)
      } catch(err) {
        return done(err)
      }
  }
  

  passport.use(new LocalStrategy(customFields, authenticateUser))


passport.serializeUser((member, done) => {
  done(null, member.email)
});

passport.deserializeUser(async (email, done) => {
  try {

      const member = prisma.user.findUnique({
        where:{email: email}
      })

    done(null, member)
  } catch(err) {
    done(err)
  }
})
}

module.exports = initialize