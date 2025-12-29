const express = require('express');
const { 
    getDashboard, 
    getMovies, 
    getAddMovies,
    postAddMovie,    
    getEditMovie,
    postEditMovie,
    deleteMovie 
} = require('../controller/adminController.js');

const upload = require('../middlewares/multer.js'); 
const router = express.Router();

router.get('/', getDashboard);
router.get('/movies', getMovies);
router.get('/add-movie', getAddMovies);
router.get('/delete-movie/:id', deleteMovie); 
router.post('/add-movie', upload.single('file'), postAddMovie);
router.get('/edit-movie/:id', getEditMovie);
router.post('/edit-movie/:id', upload.single('file'), postEditMovie);

module.exports = router;
