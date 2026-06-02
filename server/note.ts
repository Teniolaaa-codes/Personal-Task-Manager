// Backend Note
// What is BackEnd?
// This refers to the part of a website that operates on the server side, i.e. behind the scenes.
// Responsible for managing and processing data, handling business logic and performing tasks the FRONTEND CANNOT HANDLE.

// What do we use BackEnd to do?
// 1. SERVER: The backend runs on a server, which can be a single computer/laptop, a cluster of computers or super computers which houses the website/webapps.
// 2. DATABASE: The backend interacts with a database to store and retrieve data. This includes user information, contents and other data necessary for the website functionality. (MongoDB)
// 3. SERVERSIDE PROGRAMMING LANGUAGES: JavaScript/TypeScript (Node/{Framework: Express}), Python (Django, Flask), Ruby (Ruby on Rails), Java (Spring) and PHP (Laravel).
// 4. API (Application Programming Interface): The backend can expose APIs that the frontend uses to request and send data.
// 5. AUTHENTICATION AND AUTHORIZATION: The backend manages users AUTHENTICATION (verifying identity) and AUTHORIZATION (granting access to resources based on permission).
// 6. SECURITY: The backend implements security measures to protect data and ensure that the application is safe from vulnerabilities.

// TOOLS USED FOR BACKEND DEVELOPMENT
// 1. Code Editor: Visual Studio Code, Sublime Text, Atom.
// 2. DATABASE: MongoDB, MySQL, PostgreSQL, NoSQL databases.
// 3. LANGUAGES: Node... Express
// 4. TESTERS: Postman

// REQUEST AND RESPONSE
// REQUEST: There are 5 types of request
// 1. POST Request: User sending their information to a server/Database e.g. Login, SignUp, input, e.t.c.
// 2. Get Request: Retrieves data from the server/Database.
// 3. DELETE Request: Log-out, delete account, delete a post.
// 4. PATCH Request: To edit a data that has already been posted.
// 5. PUT Request: To update a data that has already been posted.

// PUT VS PATCH
// PUT: Replaces the entire resource with the new data provided in the request. If any fields are missing in the request, they will be set to their default values or removed from the resource.
// PATCH: Updates only specific fields of a resource, leaving the rest of the data intact. It allows for partial updates without affecting other fields.    

// RESPONSE:
// GOOD RESPONSE
// STATUS CODE


// Backend flow:
// There's no .tsx in backend server, it sis pure typescript
// Step 1: App.ts, Index.ts, Main.ts (A.K.A Server Files): This is where you run your server and connect to your database
// Step 2: You create a model folder: This is for defining the structure of the data that will be stored in your database
// Step 3: You create the controller folder: This is where the business logic happens...Where you define what happems between requests and response
// Step 4: You create the ROUTES folder: This is where you define your request route
// Step 5: You bring everything back to your server file.
// Step 6: Other folders you might create depending of the scale of the project: 
// i. Utils folder (utilities), Middleware folder, etc.


// READ ON
// CORS
// AXIOS

// READ UP ON CORS AND AXIOS

// CORS: Cross Origin Resource Sharing, this is a security feature implemented by web browsers to prevent malicious websites from making unauthorized requests to a different domain. It allows servers to specify which origins are permitted to access their resources, enhancing security while enabling legitimate cross-origin interactions.

// CORS is a security mechanism implemented by web browsers to restrict web pages from making requests to a different domain than the one that served the web page. It helps prevent malicious websites from accessing sensitive data on other domains without permission. When a web page makes a request to a different domain, the browser checks the CORS policy set by the server of that domain to determine if the request is allowed. If the server allows the request, it responds with appropriate headers, and the browser permits the interaction. If not, the browser blocks the request, ensuring that only authorized cross-origin requests are allowed.

// AXIOS: Axios is a popular JavaScript library used for making HTTP requests from the browser or Node.js. It provides an easy-to-use API for sending asynchronous requests to a server and handling responses, making it a common choice for interacting with APIs in web applications.