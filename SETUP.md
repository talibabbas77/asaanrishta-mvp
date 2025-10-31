# Setup Instructions for Asaan Rishta AI Agent

## Quick Start Guide

### 1. Environment Configuration

Create a `.env.local` file in the root directory with the following content:

```env
# Gemini API Configuration
GEMINI_API_KEY=your_gemini_api_key_here

# MySQL Database Configuration
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_database_password
DB_NAME=asaan_rishta

# Optional: Database Port
DB_PORT=3306
```

### 2. Get Your Gemini API Key

1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Click "Create API Key"
3. Copy the key and paste it into your `.env.local` file

### 3. Database Setup

#### Option A: MySQL Database

If you have SQL Server schema, convert it to MySQL:

```sql
CREATE TABLE Users (
  user_id INT AUTO_INCREMENT PRIMARY KEY,
  first_name VARCHAR(50),
  last_name VARCHAR(50),
  gender VARCHAR(50),
  date_of_birth DATETIME,
  religion VARCHAR(50),
  email VARCHAR(50),
  password VARCHAR(50),
  status VARCHAR(50),
  mobile_no VARCHAR(50),
  profile_createdby INT,
  marital_status VARCHAR(50),
  cast VARCHAR(50),
  height VARCHAR(50),
  education VARCHAR(50),
  city INT,
  occupation VARCHAR(50),
  terms BOOLEAN,
  role_id INT,
  user_image TEXT,
  age INT,
  userKaTaruf TEXT,
  userDiWohtiKaTaruf TEXT,
  call_status TEXT,
  created_date DATETIME,
  updated_date DATETIME,
  subscribtionStatus VARCHAR(50),
  subscribtionExpire DATETIME,
  subscribtionDate VARCHAR(50),
  connections INT,
  connectionsDescription TEXT,
  tiktokLink TEXT
);
```

#### Option B: Use Your Existing Database

Just update the connection details in `.env.local` to point to your existing database.

### 4. Install and Run

```bash
# Install dependencies
pnpm install

# Run development server
pnpm dev
```

Visit [http://localhost:3000](http://localhost:3000) to see the application.

## Testing the Agent

### Sample Queries

Try these queries in the chat interface:

1. **General Greeting**: "Assalam-o-Alaikum"
2. **User Search**: "Find female users aged 25-30"
3. **Statistics**: "Show me statistics about our users"
4. **User Count**: "How many users do we have?"
5. **Search by Religion**: "Show me Muslim users from Lahore"
6. **Education Search**: "Find users with engineering education"

## Troubleshooting

### Database Connection Issues

1. Ensure MySQL is running
2. Verify credentials in `.env.local`
3. Check if the database exists
4. Test connection using MySQL Workbench or CLI

### Gemini API Errors

1. Verify your API key is correct
2. Check API quota limits
3. Ensure you have internet connectivity
4. Check API status at Google Cloud Console

### Build Errors

1. Clear node_modules and reinstall:
```bash
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

2. Check Node.js version (requires 18+):
```bash
node -v
```

## Production Deployment

1. Build the application:
```bash
pnpm build
```

2. Set up environment variables on your hosting platform

3. Deploy to Vercel, Netlify, or your preferred platform

## Support

For additional help, refer to the main README.md file or contact the development team.

