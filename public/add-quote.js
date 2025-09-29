const submitButton = document.getElementById('submit-quote');
const newQuoteContainer = document.getElementById('new-quote');

submitButton.addEventListener('click', () => {
  const quote = document.getElementById('quote').value;
  const person = document.getElementById('person').value;

  fetch(`http://localhost:4001/api/quotes`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json', // Added headers
    },
    body: JSON.stringify({ quote, person }) // Changed: send JSON body instead of query params
  })
  .then(response => response.json())
  .then((quote) => { // Changed: API now returns the quote object directly
    const newQuote = document.createElement('div');
    newQuote.innerHTML = `
    <h3>Congrats, your quote was added!</h3>
    <div class="quote-text">${quote.quote}</div>
    <div class="attribution">- ${quote.person}</div>
    <p>Go to the <a href="index.html">home page</a> to request and view all quotes.</p>
    `
    newQuoteContainer.appendChild(newQuote);
  });
});
