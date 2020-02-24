const express = require("express");
const app = express();

// force https
app.all("*", function(req, res, next) {
  if (req.get("X-Forwarded-Proto").indexOf("https") !== -1) {
    return next();
  } else {
    res.redirect("https://" + req.hostname + req.url);
  }
});

app.use(express.static(__dirname + "/public"));

// listen for requests :)
const listener = app.listen(process.env.PORT, () => {
  console.log("Your app is listening on port " + listener.address().port);
});