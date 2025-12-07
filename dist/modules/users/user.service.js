"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.userService = exports.UserService = void 0;
const db_1 = require("../../config/db");
const bcrypt_1 = __importDefault(require("bcrypt"));
class UserService {
    async register(fullName, birthDate, email, password, role = "user") {
        const client = await db_1.pool.connect();
        try {
            const hashed = await bcrypt_1.default.hash(password, 10);
            const res = await client.query(`INSERT INTO users (full_name, birth_date, email, password, role)
         VALUES ($1, $2, $3, $4, $5) RETURNING *`, [fullName, birthDate, email, hashed, role]);
            return res.rows[0];
        }
        finally {
            client.release();
        }
    }
    async getUserByEmail(email) {
        const res = await db_1.pool.query("SELECT * FROM users WHERE email=$1", [email]);
        return res.rows[0];
    }
    async getUserById(id) {
        const res = await db_1.pool.query("SELECT * FROM users WHERE id=$1", [id]);
        return res.rows[0];
    }
    async getAllUsers() {
        const res = await db_1.pool.query("SELECT * FROM users");
        return res.rows;
    }
    async blockUser(id) {
        const res = await db_1.pool.query("UPDATE users SET is_active=false WHERE id=$1 RETURNING *", [id]);
        return res.rows[0];
    }
}
exports.UserService = UserService;
exports.userService = new UserService();
