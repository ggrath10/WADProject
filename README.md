# WADProject - Social Media Application

## Project Overview

My project is a social media application that allows users to register an account, log in, and create posts. Users can write a caption, select an optional image, and preview the image before submitting their post.

The application uses HTML, CSS, JavaScript, Node.js, Express, and MySQL. The current version focuses on account management and storing posts in the database. In the future, users will be able to view and comment on other people's posts.

<img width="2780" height="1003" alt="Entity relationship diagram" src="https://github.com/user-attachments/assets/d8f1f570-d8c8-478c-9069-7b098ac2cf4a" />

## Database Implementation

For this project, I used MySQL to create and manage the database for my social media application. I created three tables: USER, POST, and COMMENT.

### Database Tables

- **USER:** Stores account information such as username, email, hashed password, first name, and last name.
- **POST:** Stores posts created by users, including optional captions, image filenames, and the date posted.
- **COMMENT:** Designed to store comments made by users on posts, including the comment text and date commented. Commenting functionality is planned for future development.

### Table Relationships

The USER and POST tables have a one-to-many relationship because one user can create multiple posts, but each post belongs to one user.

The USER and COMMENT tables have a one-to-many relationship because one user can make multiple comments.

The POST and COMMENT tables also have a one-to-many relationship because one post can have multiple comments.

Foreign keys are used to connect these tables and maintain the relationships between them.

### SQL Schema

The SQL statements used to create the database and its tables are saved in the following file:

[View schema.sql](database/schema.sql)

### MySQL Screenshots

**1. USER Table**

The following screenshot shows the structure of the USER table, including its attributes, data types, and constraints.

![USER Table](database/screenshots/UserTable.png)

**2. POST Table**

This screenshot shows the structure of the POST table, including the UserID foreign key.

![POST Table](database/screenshots/PostTable.png)

**3. COMMENT Table**

This screenshot shows the structure of the COMMENT table, including the UserID and PostID foreign keys.

![COMMENT Table](database/screenshots/CommentTable.png)

**4. Created Tables**

The screenshot below shows the output of `SHOW TABLES;` in MySQL, confirming that all three tables were created.

![Created Tables](database/screenshots/ShowTables.png)

## Project Setup and Execution

To run this social media application locally, follow the steps below.

### 1. Required Software

- Node.js and npm
- MySQL Server and MySQL command-line client
- Git
- Visual Studio Code (recommended)

### 2. Clone the Repository

Open a terminal and run:

```bash
git clone https://github.com/ggrath10/WADProject.git
cd WADProject
```

### 3. Install Dependencies

```bash
npm install
```

This installs the packages used in the project, including Express, MySQL2, bcrypt, dotenv, and Nodemon.

### 4. Set Up the Database

Make sure MySQL Server is running. For a new database setup, run the following command from the project folder:

```bash
mysql -u root -p < database/schema.sql
```

Enter your MySQL password when prompted. This creates the WADProject database and its USER, POST, and COMMENT tables. If the tables already exist, this setup step does not need to be repeated.

### 5. Configure Environment Variables

Create a file named `.env` in the main project folder and add the following:

```env
MYSQL_HOST=localhost
MYSQL_USERNAME=root
MYSQL_PSWD=your_mysql_password
MYSQL_DB=WADProject
```

Replace the placeholder password with your own MySQL password. If you use a different MySQL account, change the username as well. The `.env` file is excluded by `.gitignore` and should not be committed to GitHub.

### 6. Start the Application

```bash
npm run dev
```

Open a web browser and go to [http://localhost:3000](http://localhost:3000).

### 7. Using the Application

Users can register an account, log in, create posts, and log out. Passwords are hashed using bcrypt before being stored in MySQL. Local storage is used to maintain the user's login state in the browser.

Users can create text-only posts or select an optional image and preview it before submitting. The caption and selected image filename are stored in the database. The actual image file is not permanently uploaded in the current version.

The backend also supports create, read, update, and delete operations for the USER and POST entities.

To verify that posts are being saved, open another terminal and connect to MySQL:

```bash
mysql -u root -p
```

Then run:

```sql
USE WADProject;
SELECT * FROM `POST`;
```

## Future Work and Enhancements

There are several features that could be added to improve this application in the future:

- **Post Feed:** Create a page where users can view posts made by other users.
- **Image Uploads:** Allow users to permanently upload and store their images.
- **Comments:** Implement commenting functionality using the existing COMMENT table.
- **User Profiles:** Allow users to view and customize their profiles.
- **Edit and Delete:** Connect the existing update and delete backend routes to the frontend.
- **Likes:** Allow users to like other users' posts.
- **Security:** Improve authentication by implementing server-side sessions and authorization checks before deploying the application publicly.

These improvements would make the application more interactive and closer to a fully functional social media platform.
