# Gaming API

Gaming API er et Node.js/Express API til administration af spil, udviklere, genrer, platforme og relationer mellem spil og kategorier/platforme.

## Teknologier

- Node.js
- Express
- TypeScript
- Prisma
- SQLite
- Dotenv
- Postman

## Installation

```powershell
npm install
Copy-Item .env.example .env
npm run db:migrate
npm run db:seed
npm run dev
```

API'et kører som standard på `http://localhost:3000`.

## Endpoints

| Resource | Base route |
|---|---|
| Games | `/api/games` |
| Genres | `/api/genres` |
| Developers | `/api/developers` |
| Platforms | `/api/platforms` |
| Relations | `/api/relations/game-genres` and `/api/relations/game-platforms` |

Each resource supports `GET`, `GET /:id`, `POST`, `PUT /:id` and `DELETE /:id`. Junction relations use the two ID parameters in read/update/delete routes.

## Database diagram

Tilføj dit publicerede SQL Draw-diagram her:

`https://sqldraw.com/` (indsæt det offentlige link til diagrammet)

## Publiceret Postman collection

Postman collection findes lokalt i [postman/GamingAPI.postman_collection.json](postman/GamingAPI.postman_collection.json).

Publicer den i Postman som en web collection, og indsæt det offentlige link her:

`https://www.postman.com/workspace/` (indsæt det publicerede collection-link)

## GitHub

Initialiser/flyt projektet til dit GitHub repository og opdater dette afsnit med repository-linket.
