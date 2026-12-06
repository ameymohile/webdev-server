# Kambaz Quizzes Backend

This Node.js and Express API supports Kambaz courses and quizzes. It uses MongoDB through Mongoose to store quizzes and student attempts.

- [Frontend repository and setup](https://github.com/ameymohile/webdev-client/tree/project)
- [Project backend deployment placeholder](https://webdev-server-ch6-ksvm.onrender.com)
- [Design and user guide](https://github.com/ameymohile/webdev-client/blob/project/DESIGN-AND-USER-GUIDE.md)

## Run locally

1. Check out the `project` branch and start MongoDB locally, or use a MongoDB Atlas database.
2. Copy [`.env.example`](.env.example) to `.env`. Set `DATABASE_CONNECTION_STRING` to your MongoDB connection string and `SESSION_SECRET` to your own secret. Keep `SERVER_ENV=development` and `CLIENT_URL=http://localhost:3000` for local testing.
3. Install dependencies and start the API.

   ```sh
   npm ci
   npm run dev
   ```

4. The API listens on [localhost on port 4000](http://localhost:4000) by default. Start the frontend with `NEXT_PUBLIC_HTTP_SERVER=http://localhost:4000`.

## Quiz API

| Action | Route |
| --- | --- |
| List or create course quizzes | `GET` or `POST /api/courses/:courseId/quizzes` |
| Read, edit, or delete a quiz | `GET`, `PUT`, or `DELETE /api/quizzes/:quizId` |
| Grade a faculty preview | `POST /api/quizzes/:quizId/preview` |
| Submit an attempt | `POST /api/quizzes/:quizId/attempts` |
| Read the latest attempt | `GET /api/quizzes/:quizId/attempts/last` |

## Deployment

Deploy the `project` branch. Use `npm ci` to install dependencies and `npm start` to start the API. Set `SERVER_ENV=production`, `DATABASE_CONNECTION_STRING`, `SESSION_SECRET`, and `CLIENT_URL` in the hosting dashboard. Use the exact HTTPS frontend origin for `CLIENT_URL`. Set the frontend's `NEXT_PUBLIC_HTTP_SERVER` to the deployed API URL.
