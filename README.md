<h1>ViruVarvidVeebileht</h1>

Project: https://github.com/users/Apeirophobia/projects/3

<h2>Developers</h2>
Ervin Püsijainen
Savva Smirnyagin
Artur Petrovski

<h2>Project Setup</h2>

Clone project to your system

Open the project in Visual Studio Code

Open Terminal in Visual Studio Code

Make sure that you are in the root directory: "...\ViruVarvidVeebileht"

open Command Prompt and enter "npm i"

Create file named: ".env" - use ".env.example" as a base
.env contains secrets that are needed to run the APIs and connect to the database.

Put .env into /backend folder.

<h3>To start full project</h3>

"npm run devstart"

backend port is stated in .env

frontend port is 5173 / http://localhost:5173/


<h3>Backend</h3>
To activate backend 
"cd backend"
"npm run dev"

backend should run on localhost:8080

<h3>Frontend</h3>

To activate frontend
"cd frontend"
"npm run dev"

<h3>Testing CRUD</h3>
in .../routes/appRoutes.js there is every route needed to test the CRUD functionality
to test these routes, we recommend using Postman or Insomnia softwares,
Notice! Create and Modify methods (put, post requests) require request body (type of Form URL Encoded) to function
Incase parameters are missing, server will return an error.

<h3>Production construction</h3>

In backend directory: "...\ViruVaravadVeebileht\backend"
Construct production code: npm run build
to run production code: npm run start
to close server: CTRL + C in Terminal

<h2>Project Database Entity Relationship Diagram</h2>
<img src="erd.png"/>
