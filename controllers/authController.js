const User = require('../models/User');

// SIGNUP
exports.signup = async (req, res) => {
    try {
        const { username, password } = req.body;
        const oldUser = await User.findOne({ username });
        if (oldUser) return res.status(400).json({ message: 'This username is already taken' });

        const newUser = new User({ username, password });
        await newUser.save();
        res.status(201).json({ message: 'Signup Successful!' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// LOGIN
exports.login = async (req, res) => {
    try {
        const { username, password } = req.body;
        const user = await User.findOne({ username, password });
        if (!user) return res.status(400).json({ message: 'Incorrect username or password' });

        // Admin check - jar username admin asel tar admin page la
        res.json({ message: 'Login Successful!', user });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};