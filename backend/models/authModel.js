const sql = require('mssql/msnodesqlv8');

exports.getUserByEmail = async (email) => {

    const request = new sql.Request();
    request.input('email', sql.VarChar, email);

    const result = await request.query(`
        SELECT * FROM Users
        WHERE email = @email AND status = 'active'
    `);

    return result.recordset[0];
};