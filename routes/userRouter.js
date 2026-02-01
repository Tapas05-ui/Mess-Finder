
//External Module
const express = require('express');
const userRouter = express.Router();

//Local Module
const userController = require('../controller/userContoller');

userRouter.get('/', userController.getHome);
userRouter.get('/userhome', userController.getUserHome);
userRouter.get('/booking', userController.getBooking);
userRouter.get('/favourite', userController.getFavourite);
userRouter.get('/details/:homeId', userController.getHomeDetails);

userRouter.post('/favourite', userController.addToFavourite);
userRouter.post('/user/remove-favourite/:homeId', userController.removeFromFavourite);


module.exports = userRouter;
