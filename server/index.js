const express = require('express');
const path = require('path');

const app = express();
const port = 8080;

// Data — do not modify
const quotes = [
  { id: 1, author: 'Marie Curie', topic: 'science', text: 'Nothing in life is to be feared, it is only to be understood.' },
  { id: 2, author: 'Albert Einstein', topic: 'science', text: 'Imagination is more important than knowledge.' },
  { id: 3, author: 'Carl Sagan', topic: 'science', text: 'Somewhere, something incredible is waiting to be known.' },
  { id: 4, author: 'Maya Angelou', topic: 'leadership', text: "I've learned that people will forget what you said, people will forget what you did, but people will never forget how you made them feel." },
  { id: 5, author: 'Nelson Mandela', topic: 'leadership', text: "It always seems impossible until it's done." },
  { id: 6, author: 'Toni Morrison', topic: 'leadership', text: 'If you have some power, then your job is to empower somebody else.' },
  { id: 7, author: 'Plato', topic: 'philosophy', text: 'Wise men speak because they have something to say; fools because they have to say something.' },
  { id: 8, author: 'Aristotle', topic: 'philosophy', text: "The more you know, the more you realize you don't know." },
  { id: 9, author: 'Frida Kahlo', topic: 'art', text: 'I never painted dreams. I painted my own reality.' },
  { id: 10, author: 'Leonardo da Vinci', topic: 'art', text: 'Simplicity is the ultimate sophistication.' },
];

// TODO: Define middleware here

// 1. logRoutes — logs the HTTP method, URL, and timestamp for every request, then calls next()

// 2. express.static() — generates middleware that serves files from the frontend/ folder
//    Use path.join(__dirname, '../frontend') to construct the absolute path

// TODO: Register middleware with app.use() before the controllers



// TODO: Define controllers here

// listQuotes — sends all quotes as JSON
//   If the request includes a ?topic= query string, send only quotes with a matching topic

// getQuote — sends a single quote whose id matches req.params.id
//   If no matching quote is found, respond with 404 and { error: 'No quote with id <id>' }



// TODO: Register endpoints here

// GET /api/quotes
// GET /api/quotes/:id



// TODO: Add a catch-all fallback that responds with 404 and { error: 'Not found: <url>' }
// Use app.use() and place it after all other routes



app.listen(port, () => {
  console.log(`Server listening on http://localhost:${port}`);
});


const express = require('express')
const path = require('path')

//const app = express()
const PORT = 8080

// Quotes data
/* const quotes = [
  { id: 1, text: "Science is a way of thinking much more than it is a body of knowledge.", author: "Carl Sagan", topic: "science" },
  { id: 2, text: "The important thing is not to stop questioning.", author: "Albert Einstein", topic: "science" },
  { id: 3, text: "The unexamined life is not worth living.", author: "Socrates", topic: "philosophy" },
  { id: 4, text: "Happiness depends upon ourselves.", author: "Aristotle", topic: "philosophy" },
  { id: 5, text: "Life is what happens when you're busy making other plans.", author: "John Lennon", topic: "life" },
  { id: 6, text: "In the middle of difficulty lies opportunity.", author: "Albert Einstein", topic: "life" },
  { id: 7, text: "The purpose of our lives is to be happy.", author: "Dalai Lama", topic: "life" },
  { id: 8, text: "Somewhere, something incredible is waiting to be known.", author: "Carl Sagan", topic: "science" },
  { id: 9, text: "He who thinks great thoughts, often makes great errors.", author: "Martin Heidegger", topic: "philosophy" },
  { id: 10, text: "Turn your wounds into wisdom.", author: "Oprah Winfrey", topic: "life" }
]
*/
/* ---------------- Middleware ---------------- */

// logRoutes middleware
const logRoutes = (req, res, next) => {
  const timestamp = new Date().toISOString()
  console.log(`${timestamp} ${req.method} ${req.url}`)
  next()
}

// register middleware BEFORE routes
app.use(logRoutes)

// serve frontend static files
const frontendPath = path.join(__dirname, '../frontend')
app.use(express.static(frontendPath))


/* ---------------- Controllers ---------------- */

// GET /api/quotes
const getQuotes = (req, res) => {
  const { topic } = req.query

  if (topic) {
    const filteredQuotes = quotes.filter(q => q.topic === topic)
    return res.json(filteredQuotes)
  }

  res.json(quotes)
}

// GET /api/quotes/:id
const getQuoteById = (req, res) => {
  const id = Number(req.params.id)

  const quote = quotes.find(q => q.id === id)

  if (!quote) {
    return res.status(404).json({ error: "Quote not found" })
  }

  res.json(quote)
}


/* ---------------- Routes ---------------- */

app.get('/api/quotes', getQuotes)
app.get('/api/quotes/:id', getQuoteById)


/* ---------------- Catch-all 404 ---------------- */

const handleNotFound = (req, res) => {
  res.status(404).json({ error: "Route not found" })
}

app.use(handleNotFound)


/* ---------------- Start Server ---------------- */

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`)
})