import 'reflect-metadata';
import { DataSource } from 'typeorm';
// Ensure the User entity exists at the specified path or update the path accordingly
import { User } from '../entities/User';
// If the file is actually named 'user.ts' (lowercase), use:
// import { User } from '../entities/user';
import { Campaign } from '../entities/Campaign';
import { Contact } from '../entities/Contact';
import { Form } from '../entities/Form';
import { Analytics } from '../entities/Analytics';

export const AppDataSource = new DataSource({
  type: 'mysql',
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '3306'),
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  synchronize: process.env.NODE_ENV === 'development', // Auto-sync in development
  logging: process.env.NODE_ENV === 'development',
  entities: [User, Campaign, Contact, Form, Analytics],
  migrations: ['src/database/migrations/*.ts'],
  subscribers: ['src/database/subscribers/*.ts'],
});

let isInitialized = false;

// Initialize database connection
export const initializeDatabase = async () => {
  try {
    if (!isInitialized && !AppDataSource.isInitialized) {
      await AppDataSource.initialize();
      isInitialized = true;
      console.log('✅ Database connected successfully');
    }
    return AppDataSource;
  } catch (error) {
    console.error('❌ Database connection failed:', error);
    throw error;
  }
};

export default AppDataSource;
