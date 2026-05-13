import express from 'express';
import cors from 'cors';

import taskRoutes from './Routes/tasks.js';

const app = express();

app.use(cors());

app.use(express.json());

/*
TASK ROUTES
*/
app.use('/tasks', taskRoutes);

/*
HOME ROUTE
*/
app.get('/', (req, res) => {
  res.json({
    message: 'Task API running'
  });
});

/*
ROUTE NOT FOUND
*/
app.use((req, res) => {
  res.status(404).json({
    message: 'Route not found'
  });
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});


