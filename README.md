# Weather API

A RESTful weather API service built with Node.js and Express.js that provides weather information for cities. The application features user authentication, multiple weather provider support, and Redis caching for optimal performance.

## 🌟 Features

- **User Authentication**
  - User registration
  - Secure login with JWT tokens
  - Password hashing using bcrypt
  - Protected routes with authentication middleware

- **Weather Data**
  - Get weather information by city name
  - Support for multiple weather providers (Visual Crossing, Mock Providor)
  - Extensible adapter pattern for easy provider integration
  - Weather data caching with Redis (1-hour TTL)

- **Performance & Scalability**
  - Redis caching to reduce API calls
  - Async/await error handling

- **Code Quality**
  - Input validation using Joi
  - MVC architecture pattern
  - Factory and Adapter design patterns
  - Middleware-based request processing

## 🛠 Technologies

### Core Technologies
- **Node.js** - JavaScript runtime environment
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database for user storage
- **Mongoose** - MongoDB object modeling
- **Redis** - In-memory data store for caching

### Security & Authentication
- **JWT (JSON Web Tokens)** - Token-based authentication
- **bcrypt** - Password hashing
- **Joi** - Input validation and schema validation

### Development Tools
- **nodemon** - Development server with auto-reload
- **dotenv** - Environment variable management

## 📦 Packages & Dependencies

### Production Dependencies
```json
{
  "express": "^5.2.1",              // Web framework
  "mongoose": "^9.0.2",              // MongoDB ODM
  "redis": "^5.10.0",                // Redis client
  "jsonwebtoken": "^9.0.3",          // JWT authentication
  "bcrypt": "^6.0.0",                // Password hashing
  "joi": "^18.0.2",                  // Input validation
  "express-async-handler": "^1.2.0", // Async error handling
  "dotenv": "^17.2.3"                // Environment variables
}
```

### Development Dependencies
```json
{
  "nodemon": "^3.1.11"                // Development server
}
```

## 🏗 Design Patterns

### 1. **Factory Pattern**
- **Location**: `factory/WeatherFactory.js`
- **Purpose**: Creates weather provider adapters dynamically based on provider name
- **Benefits**: Easy to add new weather providers without modifying existing code

### 2. **Adapter Pattern**
- **Location**: `adapters/weather/`
- **Purpose**: Provides a unified interface for different weather API providers
- **Implementation**:
  - `BaseAdapter.js` - Abstract base class defining the interface
  - `VisualCrossingAdapter.js` - Visual Crossing API implementation
  - `TestAdapter.js` - Test/mock adapter for development

### 3. **MVC (Model-View-Controller) Pattern**
- **Models**: `models/User.js` - Data models using Mongoose
- **Views**: JSON responses (RESTful API)
- **Controllers**: `controllers/` - Business logic handling
- **Routes**: `routes/` - API endpoint definitions

### 4. **Middleware Pattern**
- **Authentication Middleware**: `middlewares/auth.js` - JWT token verification
- **Cache Middleware**: `middlewares/checkCache.js` - Redis cache checking
- **Request Processing**: Express middleware chain

## 📁 Project Structure

```
weather-api/
├── adapters/
│   └── weather/
│       ├── BaseAdapter.js           # Abstract adapter class
│       ├── VisualCrossingAdapter.js # Visual Crossing implementation
│       └── testAdapter.js           # Test adapter
├── config/
│   ├── DbConnect.js                 # MongoDB connection
│   └── RedisConnect.js              # Redis connection
├── controllers/
│   ├── AuthController.js            # Authentication logic
│   └── weatherController.js         # Weather data logic
├── factory/
│   └── WeatherFactory.js            # Factory for weather providers
├── middlewares/
│   ├── auth.js                      # JWT authentication middleware
│   └── checkCache.js                # Redis cache middleware
├── models/
│   └── User.js                      # User Mongoose model
├── routes/
│   ├── auth.js                      # Authentication routes
│   └── weather.js                   # Weather routes
├── validations/
│   └── auth-validation.js           # Joi validation schemas
├── server.js                        # Application entry point
├── Dockerfile                       # Production Docker image
├── Dockerfile.dev                   # Development Docker image
├── docker-compose.yml               # Production compose file
├── docker-compose.dev.yml           # Development compose file
└── package.json                     # Dependencies and scripts
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- Docker and Docker Compose
- MongoDB (or use Docker)
- Redis (or use Docker)

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd weather-api
```

2. **Install dependencies**
```bash
npm install
```

3. **Environment Variables**
Create a `.env` file in the root directory:
```env
NODE_ENV=development
PORT=3000
MONGO_URI=mongodb://localhost:27017/weather-api
REDIS_URL=redis://localhost:6379
JWT_SECRET=your-secret-key-change-in-production
VISUAL_CROSSING_API_KEY=your-api-key-here
```

### Running the Application

#### Using Docker (Recommended)

**Production:**
```bash
docker-compose up -d
```

**Development:**
```bash
docker-compose -f docker-compose.dev.yml up
```

#### Running Locally

1. **Start MongoDB and Redis** (if not using Docker)
```bash
# MongoDB
mongod

# Redis
redis-server
```

2. **Start the application**
```bash
# Development (with nodemon)
npm run dev

# Production
npm start
```

The API will be available at `http://localhost:3000`

## 📡 API Endpoints

### Authentication

#### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

#### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "message": "Login successful",
  "user": {
    "name": "John Doe",
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

### Weather

#### Get Weather by City
```http
GET /api/weather/city?city=London&provider=visualcrossing
Authorization: <JWT_TOKEN>
```

**Query Parameters:**
- `city` (required) - City name
- `provider` (optional) - Weather provider (`visualCrossing` or `test`). Defaults to `visualCrossing`

**Response:**
```json
{
  "cityName": "London",
  "temperature": "15 °C",
  "condition": "Partly Cloudy",
  "source": "Visual Crossing"
}
```

## 🐳 Docker Configuration

### Production Dockerfile
- Uses `node:18-alpine` for smaller image size
- Runs as non-root user for security
- Includes health checks
- Optimized for production with `npm ci`

### Development Dockerfile
- Includes nodemon for hot reloading
- Mounts source code as volume
- Includes all dev dependencies

### Docker Compose Services
- **app**: Node.js application
- **mongodb**: MongoDB database with persistent volume
- **redis**: Redis cache with persistent volume
- **networks**: Isolated network for service communication

## 🔒 Security Features

- Password hashing with bcrypt (10 rounds)
- JWT token-based authentication
- Input validation with Joi
- Environment variable management
- Non-root Docker user

## 🧪 Testing

The application includes a test adapter for development and testing purposes:
```http
GET /api/weather/city?city=TestCity&provider=test
```

## 📝 Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `NODE_ENV` | Environment mode | `development` |
| `PORT` | Server port | `3000` |
| `MONGO_URI` | MongoDB connection string | - |
| `REDIS_URL` | Redis connection string | - |
| `JWT_SECRET` | Secret key for JWT tokens | - |
| `VISUAL_CROSSING_API_KEY` | Visual Crossing API key | - |

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

ISC

## 👤 Author

abdelaziz-ashraf

---

**Note**: Make sure to set strong values for `JWT_SECRET` and keep your API keys secure in production environments.

