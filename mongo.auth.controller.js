const User = require("./mongo.auth.config");
const bcrypt = require("bcrypt");

class UserController {
    static async createUser(req, res) {
        try {
            const { username, email, password, age} = req.body;
            const hashedPassword = await bcrypt.hash(password, 10);
            const newUser = new User({ username, email, password: hashedPassword, age});
            const existingUser = await User.findOne({ email: email });
            if (existingUser) {
                return res.status(400).json({ message: "Email already exists" });
            };
            await User.create(newUser);
            res.status(201).json(newUser);
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }

    static async loginUser(req, res) {
        try {
            const { email, password } = req.body;
            const user = await User.findOne({ email });
            if (!user) {
                return res.status(404).json({ message: "User not found" });
            }
            const isMatch = await bcrypt.compare(password, user.password);
            if (!isMatch) {
                return res.status(400).json({ message: "Invalid credentials" });
            }
            res.status(200).json({ message: "Login successful", user });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    static  async getAllUsers(req, res) {
        try {
            const users = await User.find();
            res.status(200).json(users);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    static  async getUserById(req, res) {
        try {
            const user = await User.findById(req.params.id);
            if (!user) {
                return res.status(404).json({ message: "User not found" });
            }           
            res.status(200).json(user);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    static async updateUser(req, res) {
        try {
            const { username, email, password, age, hobbies } = req.body;
            const updatedUser = await User.findByIdAndUpdate(
                req.params.id,
                { username, email, password, age, hobbies }
            );
            if (!updatedUser) {
                return res.status(404).json({ message: "User not found" });
            }
            res.status(200).json(updatedUser);
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }
}

module.exports = UserController;