# Quote API

A simple RESTful API for managing and serving programming quotes. This project provides endpoints to fetch quotes, search by author, add new quotes, and includes a frontend web interface for easy interaction.

## 📋 Features

- **Get all quotes** - Retrieve the complete collection of programming quotes
- **Get random quote** - Fetch a randomly selected quote
- **Search by author** - Find quotes by specific authors
- **Add new quotes** - Submit new quotes to the collection
- **Web interface** - User-friendly frontend to interact with the API
- **CORS enabled** - API can be accessed from different domains

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (version 12 or higher)
- [npm](https://www.npmjs.com/) (comes with Node.js)

### Installation

1. **Clone or download this repository**
   ```bash
   git clone <repository-url>
   cd quote-api-starting
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the server**
   ```bash
   npm start
   ```
   or
   ```bash
   node main.js
   ```

4. **Access the application**
   - **Web Interface**: Open `http://localhost:4001` in your browser
   - **API Base URL**: `http://localhost:4001/api`

## 📡 API Endpoints

### GET /api/quotes
**Description**: Get all quotes  
**Response**: Array of quote objects
```json
[
  {
    "quote": "The best thing about a boolean is even if you are wrong, you are only off by a bit.",
    "person": "Anonymous"
  }
]
```

### GET /api/quotes/random
**Description**: Get a random quote  
**Response**: Object containing a random quote
```json
{
  "quote": {
    "quote": "Java is to JavaScript as ham is to hamster.",
    "person": "Jeremy Keith"
  }
}
```

### GET /api/quotes/search?person={authorName}
**Description**: Search quotes by author name  
**Query Parameters**: 
- `person` (required): The author's name to search for

**Response**: Object containing matching quotes
```json
{
  "quotes": [
    {
      "quote": "If it's a good idea, go ahead and do it. It's much easier to apologize than it is to get permission.",
      "person": "Grace Hopper"
    }
  ]
}
```

**Error Responses**:
- `400`: Person query parameter is required
- `404`: No quotes found for this person

### POST /api/quotes
**Description**: Add a new quote  
**Request Headers**: `Content-Type: application/json`  
**Request Body**:
```json
{
  "quote": "Your inspirational quote here",
  "person": "Author Name"
}
```

**Response**: The newly added quote object
```json
{
  "quote": "Your inspirational quote here",
  "person": "Author Name"
}
```

**Error Response**:
- `400`: Quote and person are required

## 🌐 Using the Web Interface

1. **Start the server** (see installation steps above)
2. **Open your browser** and navigate to `http://localhost:4001`
3. **Available actions**:
   - Click "Fetch All Quotes" to see all quotes
   - Click "Fetch Random Quote" to get a random quote
   - Enter an author name and click "Fetch by Author" to search
   - Visit `/add-quote.html` to add new quotes

## 🧪 Testing with Postman

You can test the API endpoints using Postman:

### Get All Quotes
- **Method**: GET
- **URL**: `http://localhost:4001/api/quotes`

### Get Random Quote
- **Method**: GET
- **URL**: `http://localhost:4001/api/quotes/random`

### Search by Author
- **Method**: GET
- **URL**: `http://localhost:4001/api/quotes/search?person=Grace Hopper`

### Add New Quote
- **Method**: POST
- **URL**: `http://localhost:4001/api/quotes`
- **Headers**: `Content-Type: application/json`
- **Body** (raw JSON):
```json
{
  "quote": "Testing is doubting.",
  "person": "Your Name"
}
```

## 📁 Project Structure

```
quote-api-starting/
├── app.js              # Main Express application and API routes
├── main.js             # Server startup and configuration
├── data.js             # Quote data storage
├── utils.js            # Utility functions
├── package.json        # Project dependencies and scripts
├── README.md           # Project documentation
└── public/             # Frontend files
    ├── index.html      # Main web interface
    ├── add-quote.html  # Add quote form
    ├── script.js       # Main page JavaScript
    ├── add-quote.js    # Add quote page JavaScript
    ├── styles.css      # Styling
    └── favicon.ico     # Site icon
```

## 🛠️ Development

### Key Dependencies
- **Express.js**: Web framework for Node.js
- **CORS**: Cross-Origin Resource Sharing middleware
- **Static file serving**: Serves the frontend files

### Available Scripts
- `npm start`: Start the production server
- `node main.js`: Start the server directly

### Adding New Features

1. **API Routes**: Add new routes in `app.js`
2. **Data**: Modify the quotes array in `data.js`
3. **Frontend**: Update HTML/CSS/JS files in the `public/` folder
4. **Utilities**: Add helper functions in `utils.js`

## 🚦 Port Configuration

The server runs on port **4001** by default. You can change this by setting the `PORT` environment variable:

```bash
PORT=3000 node main.js
```

## 📝 Example Authors Available

The API comes pre-loaded with quotes from these authors:
- Grace Hopper
- Ada Lovelace
- Bill Gates
- Anonymous
- Ellen Ullman
- Bjarne Stroustrup
- And more...

## 🤝 Contributing

Feel free to fork this project and submit pull requests for any improvements:

1. Fork the repository
2. Create your feature branch
3. Make your changes
4. Test your changes
5. Submit a pull request

## 📄 License

This project is open source and available under the [ISC License](LICENSE).

## 🆘 Troubleshooting

### Common Issues

**Server won't start**:
- Make sure you've run `npm install` first
- Check that port 4001 isn't already in use
- Verify Node.js is installed: `node --version`

**Frontend not loading**:
- Ensure the server is running on port 4001
- Check browser console for any JavaScript errors
- Verify all files are in the correct directories

**API returns errors**:
- Check that request format matches the documentation
- Ensure Content-Type header is set for POST requests
- Verify the server logs for detailed error messages

---

**Happy coding! 🚀**