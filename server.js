import express from 'express';
import session from 'express-session';
import path from 'path';
import { fileURLToPath } from 'url';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'frontend')));
app.use(session({
  secret: 'mySecretKey',  
  resave: false,
  saveUninitialized: true
}));
app.post('/register', (req, res) => {
  req.session.user = req.body.username;
  req.session.pass = req.body.password;
  res.redirect('/login.html');
});
app.post('/login', (req, res) => {
  if (req.body.username === req.session.user && req.body.password === req.session.pass) {
    req.session.loggedIn = true;
    res.redirect('/index.html');
  } else {
    res.send("Invalid username or password!");
  }
});
app.post('/add-to-cart', (req, res) => {
  if (!req.session.cart) req.session.cart = [];
  req.session.cart.push(req.body.item);
  res.redirect('/cart.html');
});
app.get('/cart-items', (req, res) => {
  res.json(req.session.cart || []);
});
app.get('/logout', (req, res) => {
  req.session.destroy(() => {
    res.redirect('/login.html');
  });
});
app.listen(3000, () => console.log("Server running at http://localhost:3000"));
