const {
  app
} = require("./app.js");

// designate which PORT the server will listen on
const PORT = process.env.PORT || 4001;

// start the server
app.listen(PORT, () => {
  console.log(`Server is listening on port ${PORT}`);
});