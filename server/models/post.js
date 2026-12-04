
const { query } = require('./db_connect');

// Create POST table
async function createPostTable() {
    const sql = `
        CREATE TABLE IF NOT EXISTS \`POST\` (
            PostID INT NOT NULL AUTO_INCREMENT,
            Caption VARCHAR(255) NULL,
            Image VARCHAR(255) NULL,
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

    if (!userId) {
        throw new Error("User ID is required!");
    }
    
    if (!caption?.trim() && !image) {
        throw new Error("Please enter a caption or select an image!");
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

// UPDATE - Edit an existing post
async function updatePost(postId, post) {
    const { caption, image } = post;

    const sql = `
        UPDATE \`POST\`
        SET Caption = ?, Image = ?
        WHERE PostID = ?;
    `;

    return await query(sql, [
        caption,
        image,
        postId
    ]);
}

// DELETE - Delete an existing post
async function deletePost(postId) {
    const sql = `
        DELETE FROM \`POST\`
        WHERE PostID = ?;
    `;

    return await query(sql, [postId]);
}

module.exports = { createPostTable, getPostById, createPost, updatePost, deletePost };
