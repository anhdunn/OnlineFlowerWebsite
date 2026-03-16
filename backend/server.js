// const express = require('express');
// const cors = require('cors');
// const sql = require('mssql/msnodesqlv8');
// const path = require('path');

// const app = express();
// const port = 3000;

// app.use(cors());
// app.use(express.json());
// app.use(express.static(path.join(__dirname, '../frontend/pages')));
// app.use('/images', express.static(path.join(__dirname, '../frontend/images')));
// const config = {
//   connectionString:
//     "Driver={ODBC Driver 18 for SQL Server};" +
//     "Server=DESKTOP-5D2L4T3\\SQLAD;" +
//     "Database=FlowerWeb;" +
//     "Trusted_Connection=Yes;" +
//     "TrustServerCertificate=Yes;" +
//     "Encrypt=no;"
// };

// sql.connect(config)
//   .then(() => console.log("Connected to SQL Server"))
//   .catch(err => console.log("Database connection failed:", err));

// app.get('/', (req, res) => {
//   res.sendFile(path.join(__dirname, '../frontend/pages/homepage.html'));
// });


// //hiển thị dữ liệu hoa
// app.get('/flowers', async (req, res) => {
//   try {
//     const result = await sql.query("SELECT * FROM Flowers");
//     res.json(result.recordset);
//   } catch (err) {
//     res.status(500).send(err.message);
//   }
// });

// //lấy chi tiết từng hoa cho trang flower-detail
// app.get('/flowers/:id', async (req, res) => {
//   try {
//     const request = new sql.Request();
//     request.input('id', sql.Int, req.params.id);

//     const result = await request.query(
//       'SELECT * FROM Flowers WHERE flower_id = @id'
//     );

//     res.json(result.recordset[0]);
//   } catch (err) {
//     res.status(500).send(err.message);
//   }
// });


// //lấy review theo flowerid
// app.get('/reviews/:flowerId', async (req, res) => {
//   try {
//     const request = new sql.Request();
//     request.input('flowerId', sql.Int, req.params.flowerId);

//     const result = await request.query(`
//       SELECT 
//         r.ReviewID,
//         r.Rating,
//         r.Comment,
//         r.ImageUrl,
//         r.ReviewDate,
//         u.email AS Username   -- đổi chỗ này
//       FROM Review r
//       JOIN [Users] u ON r.UserID = u.UserID
//       WHERE r.FlowerID = @flowerId
//       ORDER BY r.ReviewDate DESC
//     `);

//     res.json(result.recordset);
//   } catch (err) {
//     console.error(err);
//     res.status(500).send(err.message);
//   }
// });

// app.get('/categories', async (req, res) => {
//   try {
//     const result = await sql.query('SELECT * FROM FlowerCategories');
//     res.json(result.recordset);
//   } catch (err) {
//     res.status(500).send(err.message);
//   }
// });

// //signin
// const bcrypt = require('bcrypt');

// app.post('/login', async (req, res) => {
//   try {
//     const { email, password } = req.body;

//     const request = new sql.Request();
//     request.input('email', sql.VarChar, email);

//     const result = await request.query(`
//       SELECT * FROM Users 
//       WHERE email = @email AND status = 'active'
//     `);

//     if (result.recordset.length === 0) {
//       return res.status(401).json({ message: 'Email không tồn tại' });
//     }

//     const user = result.recordset[0];

//     // So sánh password nhập vào với password hash trong DB
//     const isMatch = await bcrypt.compare(password, user.password);

//     if (!isMatch) {
//       return res.status(401).json({ message: 'Sai mật khẩu' });
//     }

//     // Login thành công
//     res.json({
//       message: 'Đăng nhập thành công',
//       user: {
//         UserID: user.UserID,
//         email: user.email,
//         role: user.role
//       }
//     });

//   } catch (err) {
//     res.status(500).send(err.message);
//   }
// });

// app.listen(port, () => {
//   console.log(`Server running at http://localhost:${port}`);
// });

const express = require('express');
const cors = require('cors');
const sql = require('mssql/msnodesqlv8');
const path = require('path');

const flowerRoutes = require('./routes/flowerRoutes');
const authRoutes = require('./routes/authRoutes');

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

app.use(express.static(path.join(__dirname,'../frontend/pages')));
app.use('/images',express.static(path.join(__dirname,'../frontend/images')));

const config = {
connectionString:
"Driver={ODBC Driver 18 for SQL Server};"+
"Server=DESKTOP-5D2L4T3\\SQLAD;"+
"Database=FlowerWeb;"+
"Trusted_Connection=Yes;"+
"TrustServerCertificate=Yes;"+
"Encrypt=no;"
};

sql.connect(config)
.then(()=>console.log("Connected to SQL Server"))
.catch(err=>console.log(err));

app.use('/',flowerRoutes);
app.use('/',authRoutes);

app.get('/',(req,res)=>{
res.sendFile(path.join(__dirname,'../frontend/pages/homepage.html'));
});

app.listen(port,()=>{
console.log(`Server running http://localhost:${port}`);
});