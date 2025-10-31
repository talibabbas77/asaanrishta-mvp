import mysql from 'mysql2/promise';
import { User } from './types';

class Database {
    private pool: mysql.Pool;

    constructor() {
        this.pool = mysql.createPool({
            host: process.env.DB_HOST || 'localhost',
            user: process.env.DB_USER || 'root',
            password: process.env.DB_PASSWORD || '',
            database: process.env.DB_NAME || 'asaan_rishta',
            waitForConnections: true,
            connectionLimit: 10,
            queueLimit: 0,
        });
    }

    async query<T = any>(sql: string, params?: any[]): Promise<any[]> {
        try {
            const [rows] = await this.pool.execute(sql, params);
            return rows as T[];
        } catch (error) {
            console.error('Database query error:', error);
            throw error;
        }
    }

    async getUserById(userId: number): Promise<User | null> {
        // Try with 'id' first (most common MySQL pattern)
        try {
            const rows = await this.query<User>(
                'SELECT * FROM Users WHERE id = ?',
                [userId]
            );
            return rows[0] || null;
        } catch (e) {
            // Fallback to 'user_id' if 'id' doesn't exist
            const rows = await this.query<User>(
                'SELECT * FROM Users WHERE user_id = ?',
                [userId]
            );
            return rows[0] || null;
        }
    }

    async searchUsers(criteria: Partial<User>): Promise<User[]> {
        let sql = 'SELECT * FROM Users WHERE 1=1';
        const params: any[] = [];

        if (criteria.gender) {
            sql += ' AND gender = ?';
            params.push(criteria.gender);
        }
        if (criteria.religion) {
            sql += ' AND religion = ?';
            params.push(criteria.religion);
        }
        if (criteria.marital_status) {
            sql += ' AND marital_status = ?';
            params.push(criteria.marital_status);
        }
        if (criteria.city) {
            sql += ' AND city = ?';
            params.push(criteria.city);
        }
        if (criteria.education) {
            sql += ' AND education = ?';
            params.push(criteria.education);
        }
        if (criteria.age) {
            sql += ' AND age = ?';
            params.push(criteria.age);
        }

        // Limit results for performance
        sql += ' LIMIT 50';

        return await this.query<User>(sql, params);
    }

    async searchByEmail(email: string): Promise<User[]> {
        return await this.query<User>(
            'SELECT * FROM Users WHERE email LIKE ?',
            [`%${email}%`]
        );
    }

    async searchByName(name: string): Promise<User[]> {
        return await this.query<User>(
            'SELECT * FROM Users WHERE first_name LIKE ? OR last_name LIKE ?',
            [`%${name}%`, `%${name}%`]
        );
    }

    async getAllUsers(limit: number = 100): Promise<User[]> {
        return await this.query<User>(
            'SELECT * FROM Users ORDER BY created_date DESC LIMIT ?',
            [limit]
        );
    }

    async updateUser(userId: number, updates: Partial<User>): Promise<void> {
        const fields = Object.keys(updates).map(key => `${key} = ?`).join(', ');
        const values = Object.values(updates);
        values.push(userId);

        await this.pool.execute(
            `UPDATE Users SET ${fields} WHERE user_id = ?`,
            values
        );
    }

    async createUser(userData: Partial<User>): Promise<number> {
        // Filter out undefined and null values to avoid SQL errors
        const cleanData: any = {};
        Object.keys(userData).forEach(key => {
            const value = (userData as any)[key];
            if (value !== undefined && value !== null) {
                cleanData[key] = value;
            }
        });

        if (Object.keys(cleanData).length === 0) {
            throw new Error('No valid data to insert');
        }

        const fields = Object.keys(cleanData).join(', ');
        const placeholders = Object.keys(cleanData).map(() => '?').join(', ');
        const values = Object.values(cleanData);

        const [result] = await this.pool.execute<any>(
            `INSERT INTO Users (${fields}) VALUES (${placeholders})`,
            values
        );

        return result.insertId;
    }

    async getStatistics(): Promise<any> {
        const [totalUsers] = await this.pool.execute<any[]>(
            'SELECT COUNT(*) as total FROM Users'
        );
        const [byGender] = await this.pool.execute<any[]>(
            'SELECT gender, COUNT(*) as count FROM Users GROUP BY gender'
        );
        const [byReligion] = await this.pool.execute<any[]>(
            'SELECT religion, COUNT(*) as count FROM Users GROUP BY religion'
        );

        return {
            totalUsers: totalUsers[0].total,
            byGender,
            byReligion,
        };
    }

    async saveChatMessage(userId: number, role: string, content: string): Promise<number> {
        const [result] = await this.pool.execute<any>(
            'INSERT INTO chat_messages (user_id, role, content, created_at) VALUES (?, ?, ?, NOW())',
            [userId, role, content]
        );
        return result.insertId;
    }

    async getChatHistory(userId: number, limit: number = 100): Promise<any[]> {
        // Use string interpolation for LIMIT to avoid parameter issues
        const limitValue = parseInt(String(limit));
        return await this.query<any>(
            `SELECT * FROM chat_messages WHERE user_id = ? ORDER BY created_at ASC LIMIT ${limitValue}`,
            [userId]
        );
    }

    async saveConversationSummary(userId: number, summary: string): Promise<number> {
        const [result] = await this.pool.execute<any>(
            'INSERT INTO conversation_summaries (user_id, summary, created_at) VALUES (?, ?, NOW())',
            [userId, summary]
        );
        return result.insertId;
    }

    async getConversationSummaries(userId: number): Promise<any[]> {
        return await this.query<any>(
            'SELECT * FROM conversation_summaries WHERE user_id = ? ORDER BY created_at ASC',
            [userId]
        );
    }
}

export const db = new Database();

