const Home = require('../model/homeModel');

exports.getAddHome = (req, res ,next) => {
    res.render('host/editHome', { pageTitle: 'Add Home', currPage: 'AddHome', editing: false, isLoggedIn: req.isLoggedIn, user : req.user });
}

exports.getEditHome = (req, res ,next) => {
    const homeId = req.params.homeId;
    const editing = req.query.editing === 'true';
    Home.findById(homeId).then(home => {
        if(!home){
            console.log('Home not found');
            return res.redirect('/hostHomeList');
        }
        console.log(homeId, editing);
        res.render('host/editHome', { pageTitle: 'Edit Home', currPage: 'HostList', home: home, editing: editing, isLoggedIn: req.isLoggedIn, user : req.user });
    })
}


exports.getHostList = (req, res ,next) => {
    Home.find().then(registerHome => {
        res.render('host/hostHomeList', { 
            registerHome: registerHome, 
            pageTitle: 'Host Home List', 
            currPage: 'HostList',
            isLoggedIn: req.isLoggedIn,
            user : req.user
        });
    }) 
}

exports.getPostHome = (req, res ,next) => {
    const {houseName, housePrice, description, photo, location} = req.body;
    const home = new Home({houseName, housePrice, description, photo, location});
    home.save().then(() => {
        console.log('Home Added Successfully');
    });
    res.redirect('/host/host-list');
}

exports.postEditHome = (req, res ,next) => {
    const {id, houseName, housePrice, description, photo, location} = req.body;
    Home.findById(id).then(home => {
        if(!home){
            console.log('Home not found');
            return res.redirect('/host/host-list');
        }
        home.houseName = houseName;
        home.housePrice = housePrice;
        home.description = description;
        home.photo = photo;
        home.location = location;
        return home.save()
        .then(() => {
            console.log('Home Updated Successfully');
            res.redirect('/host/host-list');
        }).catch(err => {
            console.log('Error updating home', err);
        })
    })
}

exports.postDeleteHome = (req, res, next) => {
    const homeId = req.params.homeId;
    console.log('Deleting home with ID:', homeId);
    Home.findByIdAndDelete(homeId).then(() => {
        console.log('Home deleted successfully');
        res.redirect('/host/host-list');
    }).catch(error => {
        console.log('Error deleting home', homeId);
        res.redirect('/host/host-list');
    })
    
}