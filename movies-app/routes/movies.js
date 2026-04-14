var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
    const movies = [
        {
            name: 'Inception',
            genre: 'Sci-Fi',
            year: 2010,
            rating: 8.8,
            image: 'https://m.media-amazon.com/images/I/51s+vJxXvAL._AC_.jpg'
        },
        {
            name: 'The Dark Knight',
            genre: 'Action',
            year: 2008,
            rating: 9.0,
            image: 'https://m.media-amazon.com/images/I/51EbJjlY8TL._AC_.jpg'
        },
        {
            name: 'Interstellar',
            genre: 'Sci-Fi',
            year: 2014,
            rating: 8.7,
            image: 'https://m.media-amazon.com/images/I/71n58L0fFxL._AC_SY679_.jpg'
        },
        {
            name: 'Titanic',
            genre: 'Romance/Drama',
            year: 1997,
            rating: 7.9,
            image: 'https://m.media-amazon.com/images/I/71lT2Qf7Y+L._AC_SY679_.jpg'
        },
        {
            name: 'The Matrix',
            genre: 'Sci-Fi/Action',
            year: 1999,
            rating: 8.7,
            image: 'https://m.media-amazon.com/images/I/51vpnbwFHrL._AC_.jpg'
        }
    ];
    res.render('movies', { movies: movies });
});

module.exports = router;