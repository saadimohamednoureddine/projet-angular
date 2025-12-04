const express = require('express');
const app = express();
app.use(express.json());

app.post("/login", (req, res) => {
    const { email, password } = req.body;
    if(email === "admin@mail.com" && password === "123456"){
        return res.json({ message: "Connexion réussie" });
    }
    res.status(401).json({ error: "Identifiants invalides" });
});

app.listen(3000, () => console.log("Backend running on port 3000"));
module.exports = app;