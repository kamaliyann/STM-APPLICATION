import bcrypt from "bcrypt";
import User from "../Models/User";

export function signup(req, res) {
    const { username, password } = req.body;
    if (!username || !password) {
        return res.status(400).json({ message: 'Username and password are required' });
    }
    const existing
}