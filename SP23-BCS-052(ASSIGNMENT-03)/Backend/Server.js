const express = require('express');
const cors = require('cors');

const visitorRoutes = require('./routes/visitorRoutes');
const creatorRoutes = require('./routes/creatorRoutes');
const investorRoutes = require('./routes/investorRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Routes
app.use('/visitor', visitorRoutes);
app.use('/creator', creatorRoutes);
app.use('/investor', investorRoutes);

app.get('/', (req, res) => {
    res.send('Welcome to Faisal Zahoor Crowdfunding Platform API');
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});