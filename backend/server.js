
const express = require('express');
const cors = require('cors');

const connectDB = require('./middleware/config/db');

const app = express();

app.use(cors());
app.use(express.json());
app.get('/test-server', (req, res) => {
    res.send('Main server is working');
});

connectDB();

app.use('/api/users', require('./routes/userroutes'));
app.use('/api/items', require('./routes/itemroutes'));
app.use('/api/claims', require('./routes/claimroutes'));

app.get('/', (req, res) => {
    res.send('Campus Lost and Found Portal is Running!');
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
