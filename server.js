const express = require('express');
const bodyParser = require('body-parser');

const pumpkinRouter = require('./routes/pumpkin');
const rke143Router = require('./routes/rke143');

const pumpkinData = require('./data/pumpkin.json');

const app = express();

app.use(bodyParser.json());

app.get('/', (req, res) => {
  const list = pumpkinData?.Categories?.['Pumpkin Drinks'] || [];
  const randomIndex = Math.floor(Math.random() * list.length);
  const randomDrinkRecipe = list[randomIndex];
  res.status(200).json({ randomDrinkRecipe });
});

app.use('/pumpkin', pumpkinRouter);
app.use('/rke143', rke143Router);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}.`);
});
