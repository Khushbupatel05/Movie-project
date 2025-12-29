const express = require('express');
const adminRouter = require('./routes/adminRoutes');
const connectDb = require('./config/db');

const app = express();
const PORT = 2300;

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));
app.use('/upload', express.static('upload'));

connectDb();

app.use('/', adminRouter);

app.listen(PORT, () => {
    console.log("server is running...");
    console.log("http://localhost:2300");
});
