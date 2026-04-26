const fs = require('fs');
const https = require('https');
const express = require('express');
const bodyParser = require('body-parser');
const mysql = require('mysql2');
const path = require('path');
const nodemailer = require('nodemailer');
const multer = require('multer');

const app = express();
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// ✅ Serve static files (HTML, CSS, JS, images) from your project folder
app.use(express.static(path.join(__dirname)));

// ✅ Setup file upload (for typesetting samples, etc.)
const upload = multer({ dest: 'uploads/' });

// MySQL connection
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'Mbugua_2006#',   // <-- your actual MySQL root password
  database: 'mttech'
});

db.connect(err => {
  if (err) throw err;
  console.log('✅ MySQL Connected...');
});

// ✅ Gmail transporter
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'mttechdesigners@gmail.com',
    pass: 'lvis uiac jrdh lysa' // <-- Your Gmail App Password
  }
});

// Route for contact form
app.post('/send-contact', (req, res) => {
  const { name, email, message } = req.body;
  const sql = 'INSERT INTO contacts (name, email, message) VALUES (?, ?, ?)';
  db.query(sql, [name, email, message], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).send('Error saving contact');
    }
    res.send('Contact saved successfully!');
  });
});

// ✅ Route for service orders with file upload
app.post('/send-order', upload.single('file'), (req, res) => {
  const { email, whatsapp, service, subService } = req.body;
  const file = req.file;

  // ✅ Basic email legitimacy check
  if (!email || !email.includes("@") || email.endsWith("@example.com")) {
    return res.send("invalid email");
  }

  const sql = 'INSERT INTO orders (email, whatsapp, service, subService, filePath) VALUES (?, ?, ?, ?, ?)';
  db.query(sql, [email, whatsapp, service, subService, file ? file.path : null], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).send('Error saving order');
    }

    // ✅ Email notification
    const mailOptions = {
      from: 'mttechdesigners@gmail.com',
      to: 'mttechdesigners@gmail.com',
      subject: 'New Order Notification',
      text: `New Order Received:
Service: ${service}
Sub-service: ${subService}
Email: ${email}
WhatsApp: ${whatsapp}`,
      attachments: file ? [{ filename: file.originalname, path: file.path }] : []
    };

    transporter.sendMail(mailOptions, (error, info) => {
      if (error) {
        console.error("❌ Email error:", error);
      } else {
        console.log("✅ Email sent:", info.response);
      }
    });

    res.send('Order saved and email sent successfully!');
  });
});

// ✅ Default route to load index.html automatically
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// ✅ HTTPS server setup
const options = {
  key: fs.readFileSync('key.pem'),
  cert: fs.readFileSync('cert.pem')
};

https.createServer(options, app).listen(3000, () => {
  console.log('🚀 Secure server running at https://localhost:3000');
});
