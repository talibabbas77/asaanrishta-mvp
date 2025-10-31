# Asaan Rishta - AI Agent MVP

A sophisticated AI-powered matrimonial assistant built with Next.js, Gemini AI, and MySQL integration.

## Features

- 🤖 **Intelligent AI Agent**: Powered by Google's Gemini 2.0 Flash model
- 🗄️ **Database Integration**: Direct MySQL database connectivity
- 💬 **Conversational Interface**: Natural language processing for database queries
- 🎨 **Modern UI**: Built with shadcn/ui and Tailwind CSS
- 🔍 **User Search**: Advanced filtering by gender, religion, marital status, education, and more
- 📊 **Statistics**: Real-time database insights and analytics

## Tech Stack

- **Framework**: Next.js 16
- **AI Model**: Google Gemini 2.0 Flash
- **Database**: MySQL
- **UI Library**: shadcn/ui
- **Styling**: Tailwind CSS
- **Language**: TypeScript

## Getting Started

### Prerequisites

- Node.js 18+ and pnpm
- MySQL database
- Gemini API key

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd asaan-rishta-nextjs
```

2. Install dependencies:
```bash
pnpm install
```

3. Create a `.env` file in the root directory:
```bash
cp .env.example .env
```

4. Configure environment variables in `.env`:
```env
GEMINI_API_KEY=your_gemini_api_key_here
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_database_password
DB_NAME=asaan_rishta
DB_PORT=3306
```

5. Set up your MySQL database with the Users table (see schema in project documentation)

6. Run the development server:
```bash
pnpm dev
```

7. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage

### Sample Queries

You can interact with the AI agent using natural language:

- **Search Users**: "Find male users in Lahore with engineering education"
- **Get Statistics**: "Show me user statistics by religion"
- **Profile Details**: "Show details for user ID 123"
- **User Count**: "How many users are registered?"

### Database Operations

The agent can perform the following operations:
- Search users by various criteria
- Retrieve user details
- Get database statistics
- Update user information
- Create new users
- Execute custom queries

## Project Structure

```
asaan-rishta-nextjs/
├── app/
│   ├── api/
│   │   └── chat/          # API route for chat interactions
│   ├── page.tsx            # Main page
│   └── layout.tsx          # Root layout
├── components/
│   ├── ui/                 # shadcn/ui components
│   └── chat-interface.tsx  # Main chat component
├── lib/
│   ├── agent/
│   │   └── mcp-agent.ts   # AI agent implementation
│   ├── db/
│   │   ├── mysql.ts       # Database utilities
│   │   └── types.ts       # TypeScript types
│   └── utils.ts           # Utility functions
└── .env.example            # Environment variables template
```

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `GEMINI_API_KEY` | Your Google Gemini API key | Yes |
| `DB_HOST` | MySQL host | Yes |
| `DB_USER` | Database username | Yes |
| `DB_PASSWORD` | Database password | Yes |
| `DB_NAME` | Database name | Yes |
| `DB_PORT` | Database port | No (default: 3306) |

## Database Schema

The application uses the Users table with the following key fields:
- Personal information (name, gender, DOB, age)
- Religious/cultural data (religion, cast)
- Contact information (email, mobile)
- Profile details (education, occupation, city, height)
- Subscription status
- Profile descriptions (Urdu and English)

## Development

```bash
# Start development server
pnpm dev

# Build for production
pnpm build

# Start production server
pnpm start
```

## Security Notes

- Never commit your `.env` file
- Use strong database passwords
- Enable SSL for production database connections
- Implement rate limiting for production use

## Support

For issues or questions, please contact the development team.

## License

Proprietary - Asaan Rishta
