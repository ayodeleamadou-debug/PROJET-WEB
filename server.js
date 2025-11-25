const express = require('express');
const app = express();

// rendre le répertoire public statique (pour les assets)
app.use(express.static('public'))

app.get('/', (req, res) => {
  res.send('Hello, Express !');
});

app.listen(3000, () => console.log('Serveur démarré sur http://localhost:3000'));