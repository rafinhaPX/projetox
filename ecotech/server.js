const express = require("express");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Usuário de teste
const usuario = {
    email: "dmin@ecotech.org",
    senha: "123"
};

app.post("/login", (req, res) => {

    const { email, senha } = req.body;

    console.log("Email recebido:", email);
    console.log("Senha recebida:", senha);

    if (email === usuario.email && senha === usuario.senha) {
        res.json({
            status: "sucesso",
            mensagem: "Login válido!"
        });
    } else {
        res.json({
            status: "erro",
            mensagem: "Email ou senha incorretos!"
        });
    }

});

app.listen(3000, () => {
    console.log("Servidor rodando em http://localhost:3000");
});