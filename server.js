const express = require('express');
const bodyParser = require('body-parser');

//
const rke143Router = require('./routes/rke143');

const app = express();

const pumpkinData = require('./data/pumpkin.json');

app.use(bodyParser.json());


app.get('/', (req, res) => {
    res.json({ message: 'Server is running' });
});


app.use('/rke143', rke143Router);
app.use('/pumpkin', pumpkinRouter);


//
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
