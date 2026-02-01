//code Module
const path = require('path');

// Local Module
const userRouter = require('./routes/userRouter');
const {hostRouter} = require('./routes/hostRouter');
const rootdir = require('./utils/pathUtil');
const authRouter = require('./routes/authRouter');
const User = require('./model/userModel');
//External Module
const express = require('express');
const{default: mongoose} = require ('mongoose');
const session = require('express-session');
const MongoStore = require('connect-mongodb-session')(session);
// MongoDB Connection URL
const mongoUrl = "mongodb+srv://tapast2004:tapast2004@tpcoding.cedd1qe.mongodb.net/messFinder?appName=TPCoding";

const app = express();

// for EJS Template Engine
app.set('view engine', 'ejs');
app.set('views', 'views');

const store = new MongoStore({
    uri: mongoUrl,
    collection: 'sessions'
});

// Middleware to parse URL-encoded data
app.use(express.urlencoded());

app.use(session({
    secret: 'my secret',
    resave: false,
    saveUninitialized: true,
    store: store
}));
// Middleware to serve static files
app.use(express.static(path.join(rootdir, 'public')));

app.use((req, res, next) => {
    req.isLoggedIn = req.session.isLoggedIn;
    next();
});

app.use(async(req, res, next) => {
    if(!req.session.userId){
        return next();
    }
    try{
        const user = await User.findById(req.session.userId);req.user = user;
        next();
    } catch(err) {
        console.log(err);
        next();
    }
});

app.use(userRouter);
app.use(authRouter);
app.use('/host', (req, res, next) => {
    if(req.isLoggedIn){
        next();
    }else{
        res.redirect('/login');
    }
});
app.use('/host', hostRouter);


app.use((req, res ,next) => {
    res.status(404).render('404', { pageTitle: 'Page Not Found' });
});

const PORT = 3005;

mongoose.connect(mongoUrl).then(() => {
    console.log("Mongoose connected successfully.");
    app.listen(PORT, () => {
        console.log(`Server is running on http://localhost:${PORT}`);
    })
}).catch(err => {
    console.log("Mongoose Connection Error: ", err);
})
