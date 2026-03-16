const sql = require('mssql/msnodesqlv8');

exports.getAllFlowers = async () => {
    const result = await sql.query("SELECT * FROM Flowers");
    return result.recordset;
};

exports.getFlowerById = async (id) => {
    const request = new sql.Request();
    request.input('id', sql.Int, id);

    const result = await request.query(
        "SELECT * FROM Flowers WHERE flower_id = @id"
    );

    return result.recordset[0];
};

exports.getReviewsByFlowerId = async (flowerId) => {
    const request = new sql.Request();
    request.input('flowerId', sql.Int, flowerId);

    const result = await request.query(`
        SELECT 
            r.ReviewID,
            r.Rating,
            r.Comment,
            r.ImageUrl,
            r.ReviewDate,
            u.email AS Username
        FROM Review r
        JOIN [Users] u ON r.UserID = u.UserID
        WHERE r.FlowerID = @flowerId
        ORDER BY r.ReviewDate DESC
    `);

    return result.recordset;
};

exports.getCategories = async () => {
    const result = await sql.query("SELECT * FROM FlowerCategories");
    return result.recordset;
};