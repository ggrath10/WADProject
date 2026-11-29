
const { query } = require('./db_connect');

// Create POST table
async function createPostTable() {
    const sql = `
        CREATE TABLE IF NOT EXISTS \`POST\` (
            PostID INT NOT NULL AUTO_INCREMENT,
            Caption VARCHAR(255) NOT NULL,
            Image VARCHAR(255) NOT NULL,
            DatePosted TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
            UserID INT NOT NULL,
            PRIMARY KEY (PostID),
            FOREIGN KEY (UserID) REFERENCES \`USER\`(UserID)
        );
    `;

    await query(sql);
}

createPostTable().catch(err => {
    console.error("Error creating POST table:", err);
});

 // READ - Get a post by its ID
 async function getPostById(postId) {
    const sql = `
        SELECT * FROM \`POST\`
        WHERE PostID = ?;
    `;

    const posts = await query(sql, [postId]);

    return posts[0] || null;
}

 // CREATE - Add a new post
 async function createPost(post) {
    const { caption, image, userId } = post;

    if (!caption || !image || !userId) {
        throw new Error("Caption, image, and user ID are required!");
    }

    const sql = `
        INSERT INTO \`POST\` (Caption, Image, UserID)
        VALUES (?, ?, ?);
    `;

    const result = await query(sql, [
        caption,
        image,
        userId
    ]);

    return {
        PostID: result.insertId,
        Caption: caption,
        Image: image,
        UserID: userId
    };
}

module.exports = { createPostTable, getPostById, createPost };
