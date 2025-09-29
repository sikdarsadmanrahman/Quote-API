const express = require('express');
const cors = require('cors');
const app = express();

const { quotes } = require('./data');
const { getRandomElement, makeObject } = require('./utils');

app.use(cors());
app.use(express.static('public'));
app.use(express.json()); // Add this to parse JSON request bodies

app.get('/api/quotes/random', (req, res, next) => {
  res.send({ quote: getRandomElement(quotes) });
});

app.get('/api/quotes', (req, res, next) => {
  res.send(quotes);
} );

app.get('/api/quotes/search', (req, res, next) => {
  const person = req.query.person;
  if (person) {
    const filteredQuotes = quotes.filter(q => q.person === person);
    if (filteredQuotes.length > 0) {
      res.status(200).send({ quotes: filteredQuotes });
    } else {
      res.status(404).send({ message: 'No quotes found for this person.' });
    }
  } else {
    res.status(400).send({ message: 'Person query parameter is required.' });
  }
});

app.post('/api/quotes', (req, res, next) => {
  const newQuote = req.body.quote;  // Changed from req.query to req.body
  const newPerson = req.body.person; // Changed from req.query to req.body

  if(newPerson && newQuote) {
    const arrayVal = {quote: newQuote, person: newPerson};
    quotes.push(arrayVal);
    res.status(201).send(arrayVal); // Changed to 201 (Created) status
  } else {
    res.status(400).send({ message: 'Quote and person are required.' }); // Better error message
  }
})


// export app for use in main.js and for testing
module.exports = {
  app
};

