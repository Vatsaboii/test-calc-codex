# Calculator App

A full-stack calculator application built with Node.js, Express, and vanilla JavaScript.

## Setup

```bash
npm install
npm start
```

Server runs on http://localhost:3001

## API

### POST /calculate

Request:
```json
{
  "num1": 10,
  "num2": 5,
  "operation": "add"
}
```

Response:
```json
{
  "result": 15
}
```

Supported operations: `add`, `subtract`, `multiply`, `divide`

## Structure

```
├── backend/
│   ├── server.js
│   ├── routes/calcRoutes.js
│   ├── controllers/calcController.js
│   ├── services/calcService.js
│   └── utils/validator.js
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── app.js
├── package.json
└── README.md
```
