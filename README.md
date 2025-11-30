# website-ecomobilidade
🌐 EcoMobilidade
Website desenvolvido no âmbito da unidade curricular Programação Web II (Curso de Comunicação e Design Multimédia, Escola Superior de Educação de Coimbra).

O projeto tem como objetivo promover práticas de mobilidade sustentável através de funcionalidades como:
 - organização de eventos de bicicleta
 - partilha de boleias
 - consulta de transportes públicos
 - subscrição de newsletter
 - criação e edição de perfis de utilizador

Inclui frontend em HTML/CSS/JS e backend em Node.js/Express.

🚀 Funcionalidades Principais
Frontend
 - Páginas HTML estáticas e dinâmicas
 - Menu dropdown interativo
 - Formulário de registo/login
 - Perfil de utilizador com edição
 - Newsletter com validação
 - Layout responsivo para mobile e desktop

Backend
 - API REST em Node.js/Express
 - Gestão de utilizadores (CRUD)
 - Gestão de viagens/boléias
 - Sistema de newsletter
 - Armazenamento em ficheiros JSON
 - Envio de emails via Nodemailer

🛠️ Tecnologias Utilizadas
Frontend
 - HTML5
 - CSS3
 - JavaScript (Vanilla JS)

Backend
 - Node.js
 - Express.js
 - CORS
 - Nodemailer
 - Ficheiros JSON como “base de dados”

📁 Estrutura do Projeto
ecomobilidade
│── frontend/
│   ├── index.html
│   ├── login.html
│   ├── profile.html
│   ├── edit-profile.html
│   ├── style.css
│   └── script.js
│
└── backend/
    ├── server.js
    ├── users.json
    ├── trips.json
    ├── subscribers.json
    ├── package.json
    ├── package-lock.json
