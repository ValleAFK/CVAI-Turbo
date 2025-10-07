# 🤖 AI CV Assistant - Backend

En Node.js/Express-backend for å analysere CV-er og stillingsannonser ved hjelp av AI.

---

## 🗂️ Folder Structure

/backend
├── src/
│ ├── routes/ # API routes (cv & job)
│ ├── controllers/ # Controller logic
│ ├── services/ # AI service logic
│ ├── models/ # Database models (User, Job)
│ ├── config/ # Database config
│ ├── app.js # Express setup
│ └── server.js # Server entry point
├── uploads/ # Uploaded CV files
├── .env.example # Environment example file
├── package.json
└── README.md


---

## 🚀 Getting Started

```bash
cd ./backend

1️⃣ Install dependencies
npm install
2️⃣ Set up environment file

For MacOS/Linux:

cp .env.example .env

For Windows:

copy .env.example .env

3️⃣ Run the server

Development:

npm run dev

Production:

npm start

🧠 Useful Info

Stop the server

MacOS/Linux → Cmd + C

Windows → Ctrl + C

Default URL

http://localhost:5000