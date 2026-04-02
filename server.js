const express = require('express');
const path = require('path');
const app = express();

app.use(express.static('public'));

app.use(express.static('game'));


app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public/desktop.html'));
})

app.get('/desktop', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'desktop.html'));
});

app.get('/mobile', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'mobile.html'));
});

app.listen(3000, () => {
    console.log('Server running on port 3000');
})