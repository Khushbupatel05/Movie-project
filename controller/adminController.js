const Movie = require("../models/movieModel.js");
const path = require('path');
const fs = require('fs');

const getDashboard = (req, res) => {
    res.render("index");
};

const getMovies = async (req, res) => {
    try {
        const movies = await Movie.find({});
        return res.render("movies", { movies });
    } catch (error) {
        console.log(error);
    }
};

const getAddMovies = (req, res) => {
    try {
        return res.render("addmovie");
    } catch (error) {
        console.log(error);
    }
};

const postAddMovie = async (req, res) => {
    try {
        const movie = {
            ...req.body,
            file: req.file.path
            
        };
        const newMovie = new Movie(movie);
        await newMovie.save();

        return res.redirect("/movies");
    } catch (error) {
        console.log(error);
    }
};
const deleteMovie = async (req, res) => {
    try {
        const { id } = req.params;

        const movie = await Movie.findById(id);
        if (!movie) return res.redirect('/movies');

        const imgPath = path.join(__dirname, "..", movie.file);

        fs.unlink(imgPath, (err) => {
            if (err) console.log("Image delete error:", err);
        });

        await Movie.findByIdAndDelete(id);

        return res.redirect('/movies');
    } catch (error) {
        console.log(error);
    }
};


const getEditMovie = async (req, res) => {
    try {
        const editMov = await Movie.findById(req.params.id);
        return res.render("editMovie", { editMov });
    } catch (error) {
        console.log(error);
    }
};

const postEditMovie = async (req, res) => {
    try {
        
        const updateData = {
            ...req.body
        };

        if (req.file) {
            updateData.file = req.file.path;
        }

        await Movie.findByIdAndUpdate(req.params.id, updateData);
        return res.redirect("/movies");
    } catch (error) {
        console.log(error);
    }
};

module.exports = {
    getDashboard,
    getMovies,
    getAddMovies,
    postAddMovie,
    getEditMovie,
    postEditMovie,
    deleteMovie
};
