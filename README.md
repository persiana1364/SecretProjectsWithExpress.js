🔐 Secret Projects – Express.js Practice App

This is a small training project built with Node.js and Express.js to practice:

Handling form submissions

Using middleware (express.urlencoded)

Serving static files with Express

Implementing a simple password-protected route

Working with the request–response cycle

The project checks a password submitted by the user.
If the password matches "ILoveProgramming", the user is redirected to a secret page.
Otherwise, they are taken back to the main page.

📁 Project Structure
project/
│
├── public/
│   ├── index.html        # Main page with password form
│   └── secret.html       # Hidden page shown only on correct password
│
├── index.js              # Express server logic
├── package.json
└── package-lock.json

🚀 How to Run the Project

۱) Install dependencies:

npm install


۲) Start the server:

node index.js


۳) Open in your browser:

http://localhost:3000


Password to access the secret page:

ILoveProgramming

🧠 What I Learned

How to use express.urlencoded() to parse form data

How Express serves static content

How to build protected routes

How the flow of GET → POST → Response works

How to structure a simple Express.js app

🌱 Why This Project?

This was a practice step in my Node.js & backend journey.
It helped me understand Express middleware, routing logic, and handling user input.

🛠️ Technologies Used

Node.js

Express.js

HTML / CSS

JavaScript ES6 Modules

📌 Future Improvements (Optional)

Add hashed passwords

Redirect with messages

Add a login UI instead of a plain form

Convert to EJS templates
