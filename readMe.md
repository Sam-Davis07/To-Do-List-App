# To-Do List App

[Live Website][https://to-do-list-app-sigma-blush.vercel.app/logi])

To-Do List application is built using React.js, TypeScript, Node.js, Express.js, and PostgreSQL.

Here I used Express.js for developing the backend and I have used controllers and middleware to handle requests and responses through RESTful APIs and interact with the database.

The RESTful APIs which we made are divided into two parts: Authentication APIs and Task APIs.

### Authentication APIs

So, they are used to register new users and to log in an existing users.

- `POST /register` – To register a new user.
- `POST /login` – To log in an existing user.

### Task APIs

These APIs are for logged in users for them to create and delete tasks.

- `GET /` – To fetch all tasks of the logged-in user.
- `POST /add-task` – To add a new task.
- `PUT /:id` – To update an existing task.
- `DELETE /:id` – To delete a task.

The application also uses JWT for authentication and bcrypt to securely hash user passwords.


# How To Run it locally

1. You must clone the repository in your computer using the below command on git bash:
   - git clone "https://github.com/Sam-Davis07/To-Do-List-App"
   - cd To-Do-List-App

3. Then you have to setup the backend use the below commands for the same:
   - cd backend
   - npm install

    create a .env file containing the below variables

    - PORT=5000
    - DATABASE_URL= here_put_your_postgresql_connection_string
    - JWT_SECRET= put_your_jwt_sectret_key_here

    then start the backend by this command:
    - npm run dev

5. Now install depenedencies in frontend folder
    - cd frontend
    - npm install

    create a .env file and put the below variable into it:
    - VITE_URL = http://localhost:5000

    start the frontend using this command:
    - npm run dev


Now you will be able to access the application sucessfully.

Thank you.
