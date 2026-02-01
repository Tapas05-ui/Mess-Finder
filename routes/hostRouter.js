//External Module
const express = require('express');
const hostRouter = express.Router();
// Local Module
const hostController = require('../controller/hostController');
// get request
hostRouter.get('/add-home', hostController.getAddHome);
hostRouter.get('/host-list', hostController.getHostList);

hostRouter.get('/edit-home/:homeId', hostController.getEditHome);
// post request
hostRouter.post('/add-home', hostController.getPostHome);
hostRouter.post('/edit-home', hostController.postEditHome);
hostRouter.post('/delete-home/:homeId', hostController.postDeleteHome);

exports.hostRouter = hostRouter;
