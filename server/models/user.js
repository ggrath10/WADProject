
const { query } = require('./db_connect');
const bcrypt = require('bcrypt');

async function createUserTable() {
    const sql = `
        CREATE TABLE IF NOT EXISTS \`USER\` (
            UserID INT NOT NULL AUTO_INCREMENT,
            Username VARCHAR(50) NOT NULL UNIQUE,
            Email VARCHAR(255) NOT NULL UNIQUE,
            Password VARCHAR(255) NOT NULL,
            FirstName VARCHAR(255) NOT NULL,
            LastName VARCHAR(255) NOT NULL,
            PRIMARY KEY (UserID)
        );
    `;

    await query(sql);
}

createUserTable().catch(err => {
    console.error("Error creating USER table:", err);
});

// CREATE - Register a new user
async function register(user) {
    const { firstName, lastName, username, email, password } = user;

    if (!firstName || !lastName || !username || !email || !password) {
        throw new Error("All fields are required!");
    }

    // Check if username or email already exists
    let sql = `
        SELECT UserID FROM \`USER\`
        WHERE Username = ? OR Email = ?;
    `;

    let existingUsers = await query(sql, [username, email]);

    if (existingUsers.length > 0) {
        throw new Error("Username or email already in use!");
    }

    // Hash the password
    let hashedPassword = await bcrypt.hash(password, 10);

    // Insert the new user into MySQL
    sql = `
        INSERT INTO \`USER\`
        (FirstName, LastName, Username, Email, Password)
        VALUES (?, ?, ?, ?, ?);
    `;

    let result = await query(sql, [
        firstName,
        lastName,
        username,
        email,
        hashedPassword
    ]);

    return {
        UserID: result.insertId,
        Username: username,
        Email: email,
        FirstName: firstName,
        LastName: lastName
    };
}

 // READ - Login a user
 async function login(user) {
    if (!user.username || !user.password) {
        throw new Error("Username and password are required!");
    }

    // Check if the user exists
    let sql = `
        SELECT * FROM \`USER\`
        WHERE Username = ? OR Email = ?;
    `;

    let users = await query(sql, [user.username, user.username]);

    if (users.length === 0) {
        throw new Error("Invalid username/email or password!");
    }

    let foundUser = users[0];

    // Compare password with hashed password
    let match = await bcrypt.compare(user.password, foundUser.Password);

    if (!match) {
        throw new Error("Invalid username/email or password!");
    }

    // Don't return the hashed password
    const { Password, ...safeUser } = foundUser;

    return safeUser;
}

// UPDATE - Update an existing user
async function updateUser(userId, user) {
    const { firstName, lastName, username, email } = user;

    const sql = `
        UPDATE \`USER\`
        SET FirstName = ?, LastName = ?,
            Username = ?, Email = ?
        WHERE UserID = ?;
    `;

    return await query(sql, [
        firstName,
        lastName,
        username,
        email,
        userId
    ]);
}

// DELETE - Delete an existing user
async function deleteUser(userId) {
    const sql = `
        DELETE FROM \`USER\`
        WHERE UserID = ?;
    `;

    return await query(sql, [userId]);
}

module.exports = { register, login, updateUser, deleteUser };
