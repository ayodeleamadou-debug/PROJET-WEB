const express = require('express');
const nunjucks=require('nunjucks');
const sqlite3=require('sqlite3').verbose();

const app = express();
const port=3000;


// rendre le répertoire public statique (pour les assets)
app.use(express.static('public'));

app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));
nunjucks.configure('views', {autoescape: true, express: app, noCache: true, watch: true});

app.get('/index', (req, res) => {
  res.render('index.njk');
});

app.listen(3000, () => console.log('Serveur démarré sur http://localhost:3000'));