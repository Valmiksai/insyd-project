Insyd - Real-Time Notification System (Proof of Concept)
This project is a proof-of-concept (POC) for a real-time notification system designed for Insyd, a next-generation social web platform for the architecture industry. The goal is to demonstrate a simple, effective, and scalable foundation for notifying users about relevant activity on the platform.

This implementation is intentionally minimalist, focusing purely on the core notification functionality as required for a bootstrapped startup with an initial target of 100 Daily Active Users (DAUs).

✨ Features
Real-Time Notifications: Users receive notifications instantly without needing to refresh the page, thanks to a persistent WebSocket connection.

Historical Notifications: Fetches and displays a user's past notifications upon loading the application.

User-to-User Messaging: A simple interface allows sending a notification from one user to another by specifying their User ID.

Decoupled Frontend & Backend: A modern client-server architecture, with a React frontend and a NodeJS backend, allowing for independent development and scaling.

💻 Technology Stack
Frontend:

ReactJS: For building the user interface.

WebSocket API (Browser): For handling real-time, bidirectional communication with the server.

Backend:

NodeJS: A JavaScript runtime for the server.

ExpressJS: A web application framework for NodeJS to build the API.

ws (WebSocket Library): A popular library to implement a WebSocket server.

SQLite3: A lightweight, file-based database for storing notification data.

⚙️ How It Works
The notification flow is straightforward:

Client Connects: When a user opens the app, the React frontend establishes a WebSocket connection with the NodeJS server, identifying itself with a userId.

Action Triggers Notification: A user performs an action (simulated in this POC by filling out the "Send Notification" form). This sends a standard HTTP request to the backend API.

Backend Processes: The Express server receives the request, creates a new notification, and saves it to the SQLite database.

Push via WebSocket: The server then finds the recipient's active WebSocket connection and pushes the new notification data directly to them in real-time.

UI Updates: The React frontend receives the new notification through its WebSocket listener and instantly updates the UI to display it at the top of the list.

🚀 Getting Started
Follow these steps to set up and run the project locally.

Prerequisites
Node.js (v14 or later)

npm (comes with Node.js)

Setup & Installation
Clone the repository: 

git clone <your-repository-url>
cd insyd-project


2. Set up the Backend:
# Navigate to the backend directory
cd backend

# Install dependencies
npm install

3. Set up the Frontend:

# Navigate to the frontend directory from the root
cd ../frontend

# Install dependencies
npm install

Running the Application
You need to run the backend and frontend servers in two separate terminals.

Start the Backend Server:

In a terminal, navigate to the backend directory.

#Run the command:

node server.js
The server will be running on http://localhost:3001.

Start the Frontend Application:

In a second terminal, navigate to the frontend directory.

Run the command: npm start

This will automatically open the application in your default browser at http://localhost:3000.

 Testing Your Notification System :

 Of course! Let's get this project set up on your computer, step-by-step. I'll explain everything in simple terms and give you the exact commands to use. Think of me as your personal guide. 👨‍🏫

Step 0: Before We Start (The Essentials)
Before we can build our project, we need two basic tools on your computer.

Visual Studio Code (VS Code): This is our "workshop" or "code editor." It's where we'll write and organize all our code. If you don't have it, you can download it here.

Node.js: This is our "engine room." It allows our computer to run the backend (the server part) of our application. It also comes with a tool called npm (Node Package Manager), which is like an app store for code, letting us easily add features to our project. If you don't have it, download the "LTS" version here.

Once you have both installed, you're ready to go!

Step 1: Setting Up Your Project Folder
First, let's create a main folder to hold our entire project.

Open VS Code.

Go to the top menu and click File > Open Folder.

Choose a place on your computer where you want to save your project (like your Desktop or Documents folder) and click the New folder button. Name this new folder insyd-project and open it.

Now, open the terminal inside VS Code. You can do this by clicking Terminal > New Terminal in the top menu. A command line will appear at the bottom of your screen. This is where we'll type our commands.

Let's create the two main parts of our app: the backend and the frontend.

In the VS Code terminal, type the following command and press Enter:

PowerShell

mkdir backend, frontend
This command quickly creates two new folders for us. You'll see them appear in the file explorer on the left side of VS Code.

Step 2: Building the Backend (The Engine)
The backend is the part of the app that runs on the server. It handles all the logic, like creating and sending notifications.

Navigate into the backend folder. In the terminal, type:

PowerShell

cd backend
Initialize the project. We need to create a package.json file, which is like an ID card for our backend. It keeps track of all the tools we'll use.

PowerShell

npm init -y
Install the necessary tools (dependencies). These are pre-written code packages that help us build things faster.

express: A tool to help build the server.

ws: The tool that handles the real-time WebSocket connection.

sqlite3: The tool for our simple, file-based database.

cors: A tool for security that allows our frontend and backend to talk to each other.

Run this command to install them all at once:

PowerShell

npm install express ws sqlite3 cors
Create the server file. This is where our backend code will live.

PowerShell

New-Item server.js
Add the code. Click on the server.js file in the left-hand explorer. It will open as an empty file. Copy the entire block of code from the backend immersive document I sent earlier and paste it into this server.js file. Then, save the file (Ctrl+S or Cmd+S).

Great! The backend is now fully set up.

Step 3: Building the Frontend (The User Interface)
The frontend is what the user sees and interacts with in their browser.

Navigate back to the main project folder. In the terminal, type:

PowerShell

cd ..
Create the React app. We'll use a special command that sets up a complete starter project for us. This will take a minute or two as it downloads all the necessary files.

PowerShell

npx create-react-app frontend
(Note: This command uses the frontend folder we made earlier. If it gives an error that the folder already exists, you can delete the empty frontend folder and run the command again.)

Navigate into the frontend folder.

PowerShell

cd frontend
Add the code. In the file explorer on the left, navigate to frontend > src > App.js. Click on App.js to open it. It will have some default starter code. Delete everything in that file.

Now, copy the entire block of code from the React frontend immersive document I sent you and paste it into the empty App.js file. Save the file.

Excellent! The frontend is also ready.

Step 4: Running the Application! 🎉
Our app has two parts that need to run at the same time. So, we need two separate terminals.

Start the Backend:

Make sure your current terminal is inside the backend folder. (If you're in insyd-project/frontend, type cd ../backend).

In that terminal, run the following command to start the server:

PowerShell

node server.js
You should see a message: Server is running on http://localhost:3001.

Start the Frontend:

Click the little + icon in the terminal window to open a second terminal.

In this new terminal, navigate to the frontend folder:

PowerShell

cd frontend
Now, start the React application:

PowerShell

npm start
This will automatically open a new tab in your web browser with the app running.

Step 5: Testing Your Notification System
To see it work, you need to simulate two different users.

Open the app in two separate browser windows (or tabs). Let's call them Window A and Window B.

In Window A, you'll see "Your User ID: 1".

In Window B, you'll need to pretend to be another user. To do this, you'll have to change the code slightly.

Go back to VS Code, open frontend/src/App.js.

Find this line: const [userId, setUserId] = useState(1);

Change the 1 to a 2: const [userId, setUserId] = useState(2);

Save the file. Your browser window for the app will automatically refresh. Now Window B should show "Your User ID: 2".
Now, go to Window A (User 1). In the "Send a Test Notification" box:

Enter 2 in the "Recipient User ID" field.

Type a message like "Hello from User 1!"

Click "Send Notification".

Instantly, you should see the message pop up at the top of the notifications list in Window B!