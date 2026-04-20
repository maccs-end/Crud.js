# Task API - Gerenciamento de Tarefas

API RESTful em Node.js para gerenciamento completo de tarefas (CRUD) com suporte a importação em massa via CSV.

## 🚀 Tecnologias

- **Node.js** + **Express**
- **csv-parse** — importação de tarefas via CSV
- **multer** — upload de arquivos
- **uuid** — geração de IDs únicos

## 📦 Instalação

```bash
npm install
```

## ▶️ Executar

```bash
# Produção
npm start

# Desenvolvimento (com nodemon)
npm run dev
```

O servidor inicia em `http://localhost:3333`.

---

## 📋 Endpoints

### Listar tarefas
```
GET /tasks
```
**Query params (opcionais):**
| Param | Descrição |
|-------|-----------|
| `title` | Filtra por título (busca parcial) |
| `description` | Filtra por descrição (busca parcial) |
| `completed` | `true` ou `false` |

---

### Buscar tarefa por ID
```
GET /tasks/:id
```

---

### Criar tarefa
```
POST /tasks
Content-Type: application/json

{
  "title": "Minha tarefa",
  "description": "Descrição da tarefa"
}
```

---

### Atualizar tarefa
```
PUT /tasks/:id
Content-Type: application/json

{
  "title": "Novo título",
  "description": "Nova descrição"
}
```

---

### Remover tarefa
```
DELETE /tasks/:id
```

---

### Marcar/desmarcar como concluída
```
PATCH /tasks/:id/complete
```

---

### Importar tarefas via CSV
```
POST /tasks/import
Content-Type: multipart/form-data

campo: file → arquivo .csv
```

**Formato do CSV:**
```csv
title,description
Comprar mantimentos,Ir ao mercado
Estudar Node.js,Revisar conceitos de streams
```

> Um arquivo de exemplo está disponível em `tasks_exemplo.csv`.

---

## 📁 Estrutura do Projeto

```
task-api/
├── src/
│   ├── controllers/
│   │   └── taskController.js
│   ├── middlewares/
│   │   └── upload.js
│   ├── models/
│   │   └── database.js
│   ├── routes/
│   │   └── taskRoutes.js
│   ├── app.js
│   └── server.js
├── uploads/              # Arquivos CSV temporários (ignorado no git)
├── tasks_exemplo.csv
├── .gitignore
├── package.json
└── README.md
```

---

## 🗒️ Observação

Os dados são armazenados **em memória**. Ao reiniciar o servidor, as tarefas são perdidas.
