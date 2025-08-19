# School Website Backend

This is the backend API for the school website contact form, built with Node.js, Express, MongoDB, and Nodemailer.

## Features

- Contact form submission with validation
- Email notifications for new inquiries
- MongoDB storage for contact messages
- RESTful API endpoints
- Input validation and sanitization
- Error handling and logging

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)
- Gmail account or SMTP service

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file based on `.env.example`:
   ```bash
   cp .env.example .env
   ```

4. Update the `.env` file with your configuration:
   - MongoDB connection string
   - Email credentials
   - Server settings

## Running the Server

### Development mode:
```bash
npm run dev
```

### Production mode:
```bash
npm start
```

## API Endpoints

### POST /api/contact
Submit a contact form inquiry.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+1234567890",
  "subject": "Admission Inquiry",
  "message": "I would like to know more about the admission process..."
}
```

**Response:**
```json
{
  "success": true,
  "message": "Your message has been sent successfully!",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+1234567890",
    "subject": "Admission Inquiry",
    "message": "I would like to know more about the admission process...",
    "createdAt": "2024-01-15T10:30:00.000Z"
  }
}
```

## Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| MONGODB_URI | MongoDB connection string | mongodb://localhost:27017/school_website |
| EMAIL_HOST | SMTP server host | smtp.gmail.com |
| EMAIL_PORT | SMTP server port | 587 |
| EMAIL_USER | Email username | your-email@gmail.com |
| EMAIL_PASS | Email password/app password | your-app-password |
| EMAIL_FROM | Sender email address | your-email@gmail.com |
| EMAIL_TO | Recipient email address | admin@school.com |
| PORT | Server port | 5000 |

## Security Features

- Input validation and sanitization
- Rate limiting
- CORS configuration
- Environment variable protection
- Error handling without exposing sensitive information

## Testing

You can test the API using tools like:
- Postman
- cURL
- Thunder Client (VS Code extension)

Example cURL request:
```bash
curl -X POST http://localhost:5000/api/contact \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "phone": "+1234567890",
    "subject": "Test",
    "message": "This is a test message"
  }'
```

## Frontend Integration

The frontend JavaScript file `contact-form.js` handles form submission and validation. Include it in your HTML:

```html
<script src="contact-form.js"></script>
```

## Troubleshooting

### Common Issues

1. **MongoDB connection failed**: Check your MONGODB_URI in .env
2. **Email not sending**: Verify email credentials and enable "less secure apps" or use app password
3. **CORS errors**: Ensure the frontend is running on the allowed origin
4. **Port already in use**: Change the PORT in .env or kill the process using the port

### Debug Mode

Set NODE_ENV=development in your environment to enable detailed error messages.

## License

This project is open source and available under the [MIT License](LICENSE).
