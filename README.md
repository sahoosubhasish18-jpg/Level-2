# Task 2: Inline Styles, Basic Interaction, and Server-Side Validation

## Overview
This project extends the basic form server with advanced features including complex forms, client-side validation, server-side validation, and temporary data storage.

## Features Implemented

### 1. **Extended HTML with Complex Forms**
- Multi-field registration form with various input types:
  - Text inputs (Full Name)
  - Email field
  - Telephone field
  - Number field (Age)
  - Select dropdown (Country)
  - Textarea (Message)
  - Checkbox (Terms & Conditions)

### 2. **Client-Side Validation with Inline JavaScript**
- Real-time validation on blur events
- Immediate feedback with error messages
- Validation functions for:
  - Email format validation
  - Phone number validation (10 digits)
  - Age range validation (18-120)
  - Required field validation
  - Message length validation (minimum 10 characters)
- Visual error indicators (red borders on error fields)
- Form submission prevention if validation fails

### 3. **Server-Side Validation**
- Robust validation on the server to ensure data integrity
- Security validation independent of client-side checks
- Email format validation using regex
- Phone number normalization and validation
- Age range enforcement
- Message length verification
- Terms agreement verification
- Error messages sent back to the form for display

### 4. **Temporary Server-Side Storage**
- In-memory array to store validated submissions
- Each submission includes:
  - All form fields
  - Submission timestamp
  - Unique submission ID
- Persistent storage during server session
- Ability to view all submissions
- Clear all submissions functionality

## Project Structure

```
Level1 task 2/
├── package.json          # Dependencies and scripts
├── server.js             # Express server with validation logic
├── public/
│   └── style.css         # CSS styling with inline styles support
└── views/
    ├── index.ejs         # Registration form with inline JavaScript
    ├── result.ejs        # Success page showing submitted data
    └── submissions.ejs   # Page displaying all stored submissions
```

## Installation & Running

### Prerequisites
- Node.js installed on your system

### Setup
```bash
# Navigate to the project directory
cd "Level1 task 2"

# Install dependencies
npm install

# Start the server
npm start
```

The server will start on `http://localhost:3000`

## Usage

### Main Routes

1. **GET / (Form Page)**
   - Displays the registration form
   - Shows count of stored submissions

2. **POST /submit (Form Submission)**
   - Receives form data
   - Validates server-side
   - Returns validation errors if any
   - Stores validated data if successful
   - Renders success page with submitted data

3. **GET /submissions (View Submissions)**
   - Displays all stored submissions in a table
   - Shows submission messages
   - Provides option to clear all submissions

4. **POST /clear (Clear Submissions)**
   - Clears all stored submissions
   - Redirects back to submissions page

## Validation Rules

| Field | Rules |
|-------|-------|
| Full Name | Required, non-empty |
| Email | Required, valid email format |
| Phone | Required, exactly 10 digits |
| Age | Required, integer between 18-120 |
| Country | Required, one of predefined options |
| Message | Required, minimum 10 characters |
| Terms | Must be checked/accepted |

## Client-Side Validation Features

- **Real-time feedback**: Errors shown immediately on blur
- **Visual indicators**: Error fields highlighted in red
- **Form submission**: Prevents submission if validation fails
- **Clear errors**: Error messages cleared when field becomes valid

## Server-Side Validation Features

- **Security**: Independent validation on every submission
- **Error handling**: Specific error messages for each field
- **Data sanitization**: Whitespace trimming
- **Type checking**: Ensures correct data types

## Styling

The project uses:
- **CSS Variables** for theme consistency
- **Responsive design** with flexbox
- **Inline styles** within JavaScript for dynamic styling
- **Modern UI elements** with hover effects and transitions
- **Error state styling** for user feedback

## Technology Stack

- **Backend**: Express.js (Node.js)
- **Templating**: EJS
- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Data Storage**: In-memory array

## Data Flow

```
Form Input (Client)
    ↓
Client-Side Validation (JavaScript)
    ↓
Form Submission
    ↓
Server-Side Validation (Express)
    ↓
Valid Data? → Yes → Store in Memory Array → Show Success Page
           → No → Show Errors → Return to Form
    ↓
User can view all submissions at /submissions
```

## Future Enhancements

- Database integration (MongoDB, PostgreSQL)
- User authentication
- Data export (CSV, PDF)
- Email notifications
- Rate limiting
- File uploads
- Advanced analytics

## Notes

- All data is stored in-memory and will be lost when the server restarts
- For production use, implement proper database storage
- Implement rate limiting to prevent spam
- Add CSRF protection for form submissions
# Level-2
# Registration-Form
