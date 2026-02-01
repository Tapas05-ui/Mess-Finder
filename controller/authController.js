const { check, validationResult } = require('express-validator');
const User = require('../model/userModel');
const bcrypt = require('bcryptjs');
exports.getLogin = (req, res, next) => {
    res.render('auth/login', { 
        pageTitle: 'Login', 
        currPage: 'Login' ,
        isLoggedIn: false,
        errors: [],
        oldInput: { email: ''},
        user: {}
    });
}

exports.getSignup = (req, res, next) => {
    res.render('auth/signup', { 
        pageTitle: 'Signup', 
        currPage: 'signup' ,
        isLoggedIn: false,
        errors: [],
        oldInput: { username: '', email: '', userType: '' },
        user: {}
    });
}

exports.postLogin = async (req, res, next) => {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if(!user){
        return res.status(422).render('auth/login', {
        pageTitle: 'Signup',
        currPage: 'signup',
        isLoggedIn: false,
        errors: ['User not found. Please sign up first.'],
        oldInput: { email },
        user: {}
        });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if(!isMatch){
        return res.status(422).render('auth/login', {
        pageTitle: 'Signup',
        currPage: 'signup',
        isLoggedIn: false,
        errors: ['Invalid password. Please try again.'],
        oldInput: { email },
        user: {}
        });
    }
    
    req.session.isLoggedIn = true;
    //req.session.user = user;
    req.session.userId = user._id.toString();
    await req.session.save();

    res.redirect('/');
}

exports.postSignup = [
    check('username')
    .notEmpty()
    .trim()
    .isLength({min : 5})
    .withMessage('Username must be at least 5 characters long.')
    .matches(/^[a-zA-Z0-9_]+$/)
    .withMessage('Username must contain only letters, numbers, and underscores.'),

    check('email')
    .isEmail()
    .withMessage('Please enter a valid email address.')
    .normalizeEmail(),

    check('password')
    .isLength({min : 6})
    .withMessage('Password must be at least 6 characters long.')
    .matches(/\d/)
    .withMessage('Password must contain at least one number.')
    .trim(),

    check('confirmPassword')
    .custom((value, {req}) => {
        if(value !== req.body.password){
            throw new Error('Passwords do not match');
        }
        return true;
    }),

    check('userType')
    .notEmpty()
    .withMessage('Please select a user type.')
    .isIn(['guest', 'host'])
    .withMessage('Invalid user type selected.'),

    check('terms')
    .notEmpty()
    .withMessage('You must accept the terms and conditions.')
    .custom((value) => {
        if(value !== 'on'){
            throw new Error('You must accept the terms and conditions.');
        }
        return true;
    }),

    (req, res, next) => {
    const { username, email, password, userType } = req.body;
    const errors = validationResult(req);
    if(!errors.isEmpty()){
        return res.status(422).render('auth/signup', {
            pageTitle: 'Signup',
            currPage: 'signup',
            isLoggedIn: false,
            errors: errors.array().map(err => err.msg),
            oldInput: { username, email, password, userType },
            user: {}
        });
    }

    bcrypt.hash(password, 12).then(hashedPassword => {
        const newUser = new User({username, email, password: hashedPassword, userType});
        return newUser.save();
    })
    .then(() => {
        console.log("User registered successfully.");
        res.redirect('/login');
    }).catch(err => {
        return res.status(422).render('auth/signup', {
            pageTitle: 'Signup',
            currPage: 'signup',
            isLoggedIn: false,
            errors: [err.message],
            oldInput: { username, email, password, userType },
            user: {}
        });
    });
    
}];

exports.postLogout = (req, res, next) => {
    //res.cookie("isLoggedIn", false);
    req.session.destroy(() => {
        res.redirect('/login');
    });  
}