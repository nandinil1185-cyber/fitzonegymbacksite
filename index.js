
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors({
    origin: ['http://localhost:4200', 'https://fitzonegymfrontsite.vercel.app']
}));

app.use(express.json());

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/admin', require('./routes/adminRoutes'));
app.use('/api/members', require('./routes/memberRoutes'));
app.use('/api/trainers', require('./routes/trainerRoutes'));
app.use('/api/batches', require('./routes/batchRoutes'));
app.use('/api/plans', require('./routes/planRoutes'));
app.use('/api/payments', require('./routes/paymentRoutes'));
app.use('/api/feedback', require('./routes/feedbackRoutes'));
app.use('/api/dashboard', require('./routes/dashboardRoutes'));

// Home Route
app.get('/', (req, res) => {
    res.send('Gym Backend Chaloo Ahe!');
});

// Database and Server
const PORT = process.env.PORT || 3000;

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log('MongoDB Connected - GymDB');

        app.listen(PORT, () => {
            console.log(`Server chaloo ahe - http://localhost:${PORT}`);
        });
    })
    .catch(err => {
        console.log('MongoDB Error:', err);
    });
