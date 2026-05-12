# internship-tracker
An intership tracker system that helps student manage application status, organize companies application and interviews.

Features
- User registration and login system
- Forgot password with email reset link
- Add internship applications
- Update status (Listed, Applied, Interview, Offered, Accepted, Rejected)
- Edit and delete applications
- Search and filter applications
- Dashboard with:
  Total applications
  Status breakdown chart
  Recent applications

Tech Stack
- Python (Flask)
- Flask-SQLAlchemy
- MySQL
- Flask-Mail
- HTML, Bootstrap 5
- Chart.js

Database Structure
Users (username, email, pwd, created_at)
Applications (id, username, comapny, role, location, status, last_updated, notes)

Security Notes
- Passwords are hashed using Werkzeug
- Email reset uses time-limited token
- Session-based authentication

Future Improvements
- File upload for resumes
- Better analytics dashboard
- Mobile responsive UI improvements

Author
By Nurul Izzati Hayat