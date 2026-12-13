require('dotenv').config();

const express = require("express");
const cors = require("cors");
const {Pool} = require("pg");
const bcrypt = require("bcrypt");
const app = express();
app.use(express.json());
app.use(cors());
const jwt = require("jsonwebtoken");
const authenticate_token = require("./middleware/authmiddle");
app.use("/tasks", authenticate_token);


const db = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT,
});
    

app.get("/", (req,res) => {
    res.send('Docker calisiyor.');
});

app.get("/tasks", (req, res) => {

    const userID = req.user.user_id;
    db.query('SELECT * FROM tasks WHERE user_id=$1 ', [userID])
        .then((result) => {
            res.json(result.rows);
        })
        .catch((error) => {
            console.error(error);
            res.status(500).json({ error: "task verileri alinamadi" });
        });
});


app.delete("/tasks/:id", async (req, res) => {
    const userID = req.user.user_id;
    const id = req.params.id;
    try{
        await db.query(
            'DELETE FROM tasks WHERE id = $1 AND user_id = $2', [id, userID]);
        res.json({message:'silindi'});
    }catch(err){
        console.error(err);
        res.status(500).json({error: 'silinemedi'});
    }

});

app.post("/tasks", async(req,res) => {
    const { title } = req.body;
    const userID = req.user.user_id;
    try{
        const result = await db.query('INSERT INTO tasks (title, done, user_id) VALUES ($1, false, $2) RETURNING *', [title, userID]);
        res.status(201).json(result.rows[0]);
    }catch (err){
        console.error(err);
        res.status(500).json({error: 'görev eklenemedi'})
    }
});

app.put("/tasks/:id", async (req,res) => {
    const id = req.params.id;
    const userID = req.user.user_id;
    const { done } = req.body;

    try{
        const result = await db.query('UPDATE tasks SET done = $1 WHERE id = $2 AND user_id = $3 RETURNING *', [done, id, userID])
        res.json(result.rows[0]);

    }
    catch(err){
        console.error(err);
        res.status(500).json({error:'durum değiştirilemedi'})
    }
})

app.post("/users", async (req,res) => {
    const {username, password} = req.body;
    const hashed_password = await bcrypt.hash(password, 10);

    try{
    await db.query("INSERT INTO users (username, password_hash) VALUES ($1, $2)", [username, hashed_password])
   
    res.json({message: "Kullanici olusturuldu"});}

    catch (error) {
        console.error(error);
        res.status(500).json({error: "Kullanici olusturulamadi"});
    }
})

app.post("/login", async (req,res) => {
    const {username, password} = req.body;

    const user = await db.query("SELECT * FROM users WHERE username = $1", [username]);

    if (user.rows.length === 0) {
        return res.status(404).json({ error: "Kullanici adi veya şifre hatali" });
    }

    const pwcontrol = await bcrypt.compare(password, user.rows[0].password_hash);
    if (!pwcontrol) {
        return res.status(401).json({ error: "Kullanici adi veya şifre hatali" });
    }

    const jwtoken = jwt.sign(
        {user_id: user.rows[0].id},
        process.env.JWT_SECRET,
        {expiresIn: "2h"}

    );
    res.json({ message: "Giris basarili",
        token: jwtoken
    });
});

app.listen(3000);