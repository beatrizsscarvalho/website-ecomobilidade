require('dotenv').config();
const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors');
const nodemailer = require('nodemailer');

const app = express();
const PORT = 3000;

// Middlewares
aapp.use(cors({
  origin: 'http://127.0.0.1:5500' // Ou a URL do seu frontend
}));
app.use(express.json());

// Paths para os .json
const USERS_FILE = path.join(__dirname, 'users.json');
const TRIPS_FILE = path.join(__dirname, 'trips.json');
const SUBSCRIBERS_FILE = path.join(__dirname, 'subscribers.json');

// Configuração do transporter de email
const transporter = nodemailer.createTransport({
  service: process.env.EMAIL_SERVICE || 'Gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD
  }
});

// Funções utilitárias
function readData(file) {
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch (err) {
    if (err.code === 'ENOENT') {
      // Se o arquivo não existir, cria um array vazio
      if (file === SUBSCRIBERS_FILE) return [];
      return file === USERS_FILE ? [] : [];
    }
    throw err;
  }
}

function writeData(file, data) {
  fs.writeFileSync(file, JSON.stringify(data, null, 2));
}
// Newsletter Route
app.post('/subscribe', async (req, res) => {
  const { email } = req.body;
  
  if (!email || !email.includes('@')) {
    return res.status(400).json({ error: "Email inválido" });
  }

  console.log(`Novo inscrito: ${email}`);
  
  // Simulação de envio de email (substitua por um serviço real em produção)
  res.status(200).json({ 
    success: true,
    message: "Inscrição realizada! Verifique seu email."
  });
});
// Rota para newsletter
app.post('/subscribe', async (req, res) => {
  const { email } = req.body;
  
  if (!email) {
    return res.status(400).json({ error: "Email é obrigatório" });
  }

  try {
    // Configuração do email
    const mailOptions = {
      from: `EcoMobilidade <${process.env.EMAIL_USER}>`,
      to: email,
      subject: 'Bem-vindo à EcoMobilidade!',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h1 style="color: #2e7d32;">Obrigado por te juntares à EcoMobilidade!</h1>
          <p>Estás agora inscrito na nossa newsletter e receberás as últimas novidades sobre:</p>
          <ul style="margin-left: 20px;">
            <li>Eventos de bicicleta na tua área</li>
            <li>Oportunidades de boleias partilhadas</li>
            <li>Dicas para mobilidade sustentável</li>
            <li>Promoções em transportes públicos</li>
          </ul>
          <p>Juntos podemos fazer a diferença para um planeta mais verde!</p>
          <p style="margin-top: 30px;">
            <a href="http://localhost:3000" style="background-color: #2e7d32; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px;">Visita o nosso site</a>
          </p>
          <p style="margin-top: 30px; font-size: 0.9em; color: #666;">
            A equipa EcoMobilidade<br>
            Portugal, Coimbra 3045-093
          </p>
        </div>
      `
    };

    // Envio do email
    await transporter.sendMail(mailOptions);

    // Salva o email do inscrito
    let subscribers = readData(SUBSCRIBERS_FILE);
    if (!subscribers.includes(email)) {
      subscribers.push(email);
      writeData(SUBSCRIBERS_FILE, subscribers);
    }

    console.log(`Novo inscrito: ${email}`);
    res.status(200).json({ success: true });
  } catch (error) {
    console.error('Erro ao enviar email:', error);
    res.status(500).json({ success: false, error: 'Erro ao enviar email' });
  }
});

// Rota para login/registo
app.post('/login', (req, res) => {
  const { email, nome, apelido, telefone } = req.body;
  let users = readData(USERS_FILE);
  let user = users.find(u => u.email === email);

  if (!user) {
    user = { nome, apelido, email, telefone, transporte: '', localizacao: '', estrelas: 0 };
    users.push(user);
    writeData(USERS_FILE, users);
  }
  res.json(user);
});

// Rota para buscar perfil
app.get('/perfil/:email', (req, res) => {
  const users = readData(USERS_FILE);
  const user = users.find(u => u.email === req.params.email);
  res.json(user || {});
});

// Rota para atualizar perfil
app.put('/perfil/:email', (req, res) => {
  let users = readData(USERS_FILE);
  const idx = users.findIndex(u => u.email === req.params.email);
  if (idx === -1) return res.status(404).json({ message: 'Utilizador não encontrado' });
  users[idx] = { ...users[idx], ...req.body };
  writeData(USERS_FILE, users);
  res.json(users[idx]);
});

// Rota para apagar conta
app.delete('/perfil/:email', (req, res) => {
  let users = readData(USERS_FILE);
  users = users.filter(u => u.email !== req.params.email);
  writeData(USERS_FILE, users);
  res.sendStatus(200);
});

// Rota para viagens
app.get('/viagens', (req, res) => {
  const trips = readData(TRIPS_FILE);
  res.json(trips);
});

app.post('/viagens', (req, res) => {
  const trips = readData(TRIPS_FILE);
  trips.push(req.body);
  writeData(TRIPS_FILE, trips);
  res.sendStatus(201);
});

// Inicia servidor
app.listen(PORT, () => {
  console.log(`API rodando em http://localhost:${PORT}`);
  
  // Cria arquivos JSON se não existirem
  if (!fs.existsSync(USERS_FILE)) {
    writeData(USERS_FILE, []);
  }
  if (!fs.existsSync(TRIPS_FILE)) {
    writeData(TRIPS_FILE, []);
  }
  if (!fs.existsSync(SUBSCRIBERS_FILE)) {
    writeData(SUBSCRIBERS_FILE, []);
  }
});