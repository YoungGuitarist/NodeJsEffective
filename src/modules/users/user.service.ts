import { pool } from "../../config/db";
import bcrypt from "bcrypt";

export class UserService {
  async register(fullName: string, birthDate: string, email: string, password: string, role = "user") {
    const client = await pool.connect();
    try {
      const hashed = await bcrypt.hash(password, 10);
      const res = await client.query(
        `INSERT INTO users (full_name, birth_date, email, password, role)
         VALUES ($1, $2, $3, $4, $5) RETURNING *`,
        [fullName, birthDate, email, hashed, role]
      );
      return res.rows[0];
    } finally {
      client.release();
    }
  }

  async getUserByEmail(email: string) {
    const res = await pool.query("SELECT * FROM users WHERE email=$1", [email]);
    return res.rows[0];
  }

  async getUserById(id: number) {
    const res = await pool.query("SELECT * FROM users WHERE id=$1", [id]);
    return res.rows[0];
  }

  async getAllUsers() {
    const res = await pool.query("SELECT * FROM users");
    return res.rows;
  }

  async blockUser(id: number) {
    const res = await pool.query("UPDATE users SET is_active=false WHERE id=$1 RETURNING *", [id]);
    return res.rows[0];
  }
}

export const userService = new UserService();
