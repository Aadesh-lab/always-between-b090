# Express Backend Service

A production-ready Node.js Express backend service with MongoDB integration.

## Features

- Express.js web framework
- MongoDB with Mongoose ODM
- CORS enabled
- Security headers with Helmet
- Request logging with Morgan
- Environment configuration with dotenv
- Graceful shutdown handling
- Error handling middleware

## Prerequisites

- Node.js (>=16.0.0)
- MongoDB
- npm or yarn

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy the environment file and configure:
   ```bash
   cp .env.example .env
   ```
4. Update the `.env` file with your configuration

## Usage

### Development
```bash
npm run dev
```

### Production
```bash
npm start
```

## Project Structure

```
src/
├── controllers/     # Route controllers
├── models/         # Database models
├── routes/         # API routes
└── server.js       # Main application file
```

## Environment Variables

- `PORT`: Server port (default: 3000)
- `MONGODB_URI`: MongoDB connection string
- `NODE_ENV`: Environment mode (development/production)

## API Endpoints

- `GET /`: Health check endpoint

## License

MIT