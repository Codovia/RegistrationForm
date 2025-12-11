# Student Registration Form Web Application

A basic web application for student registration built with HTML, CSS, JavaScript, jQuery, and PHP.

## Features

- **Responsive Design**: Works on desktop and mobile devices
- **Form Validation**: Client-side and server-side validation
- **Real-time Validation**: Instant feedback as users type
- **Professional Styling**: Clean, basic design that looks like a new developer's work
- **Data Processing**: PHP processes form data and displays formatted results
- **User-Friendly Interface**: Loading states, animations, and smooth transitions

## Form Fields

- First Name (required)
- Last Name (required)
- Email Address (required)
- Phone Number (required)
- Date of Birth (required)
- Gender (required)
- Course Selection (required)
- Address (required)
- Password (required)
- Confirm Password (required)
- Terms & Conditions Agreement (required)

## Technologies Used

- **HTML5**: Form structure and semantic markup
- **CSS3**: Styling, animations, and responsive design
- **JavaScript/jQuery**: Client-side validation and form handling
- **PHP**: Server-side processing and result display

## How to Run

1. **Using PHP Built-in Server** (Recommended):

   ```bash
   cd /home/nandan/Desktop/web_assignment/two
   php -S localhost:8000
   ```

   Then open your browser and go to: `http://localhost:8000`

2. **Using XAMPP/WAMP/LAMP**:

   - Place the files in your web server's document root
   - Start Apache and MySQL services
   - Open your browser and navigate to the application

3. **Using Python** (if PHP is not available):
   ```bash
   cd /home/nandan/Desktop/web_assignment/two
   python -m http.server 8000
   ```
   Note: PHP functionality will not work with Python server

## File Structure

```
/home/nandan/Desktop/web_assignment/two/
├── index.html      # Main registration form
├── styles.css      # CSS styling
├── script.js       # JavaScript/jQuery functionality
├── process.php     # PHP form processing
└── README.md       # This file
```

## Features Breakdown

### Client-Side Features (JavaScript/jQuery):

- Real-time form validation
- Password strength indicator
- Phone number auto-formatting
- Character counter for address field
- Form animations and transitions
- Error message display
- Loading states

### Server-Side Features (PHP):

- Form data sanitization
- Server-side validation
- Age calculation from date of birth
- Registration ID generation
- Session management
- Formatted result display

### CSS Features:

- Responsive design
- Gradient backgrounds
- Hover effects
- Form field animations
- Success/error state styling
- Print-friendly result page

## Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Notes

- This application uses session storage to demonstrate data persistence
- In a production environment, you would typically save data to a database
- The password is masked in the display for security
- The application includes both client-side and server-side validation for security

## Future Enhancements

- Database integration
- Email confirmation system
- File upload functionality
- Advanced security features
- Admin panel for viewing registrations
