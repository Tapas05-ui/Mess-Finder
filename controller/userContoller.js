const Home = require('../model/homeModel');
const User = require('../model/userModel');

exports.getHome = (req, res ,next) => {
    console.log('session data:', req.session);
    Home.find().then(registerHome => {
        res.render('user/home', { 
            registerHome: registerHome, 
            pageTitle: 'Home Page', 
            currPage: 'Home', 
            isLoggedIn: req.isLoggedIn ,
            user : req.user
        });
    })
}

exports.getUserHome = (req, res ,next) => {
    Home.find().then(registerHome => {
        res.render('user/userHomeList', { 
            registerHome: registerHome, 
            pageTitle: 'User Home Page', 
            currPage: 'UserHome', 
            isLoggedIn: req.isLoggedIn,
            user : req.user 
        });
    })
}

exports.getBooking = (req, res ,next) => {
    res.render('user/bookingList', { 
        pageTitle: 'Booking Page', 
        currPage: 'Booking', 
        isLoggedIn: req.isLoggedIn,
        user : req.user
    });
}

exports.getFavourite = async (req, res ,next) => {
    const userId = req.session.userId;
    const user = await User.findById(userId).populate('favourite');
    res.render('user/favouriteList', { 
        favouriteList: user.favourite, 
        pageTitle: 'Favourite Page', 
        currPage: 'Favourite', 
        isLoggedIn: req.isLoggedIn,
        user : req.user
    });
    
}

exports.addToFavourite = async (req, res ,next) => {
    const homeId = req.body.homeId;
    const userId = req.session.userId;
    const user = await User.findById(userId);
    if(!user.favourite.includes(homeId)){
        user.favourite.push(homeId);
        await user.save();
    }
    res.redirect('/favourite');
}    
       

exports.getHomeDetails = (req, res ,next) => {
    const homeId = req.params.homeId;
    Home.findById(homeId).then(home => {
        res.render('user/homeDetail', { home: home, pageTitle: 'Details Page', currPage: 'UserHome', isLoggedIn: req.isLoggedIn, user : req.user });
    });
}

exports.removeFromFavourite = async (req, res, next) => {
    const homeId = req.params.homeId;
    const userId = req.session.userId;
    const user = await User.findById(userId);
    if(user.favourite.includes(homeId)){
        user.favourite = user.favourite.filter(fav => fav != homeId);
        await user.save();
    }
    res.redirect('/favourite');
}
