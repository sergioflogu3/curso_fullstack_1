import 'dotenv/config';
import express, { Request, Response } from 'express';
import usersRoutes from './routes/users.routes';
import projectsRoutes from './routes/projects.routes';

const app = express();
app.use(express.json());

app.get('/', (req: Request, res: Response) => {
  res.json({ message: 'TaskFlow API funcionando con TypeScript' });
});

app.use('/api/users', usersRoutes);
app.use('/api/projects', projectsRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor en http://localhost:${PORT}`);
});
