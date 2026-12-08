import express from 'express';
import projectRoutes from './projects';
import taskRoutes from './tasks';

const APIRouter = express.Router();

APIRouter.get('/health', (req, res) => {
  res.status(200).json({
    message: 'Task Management API is running',
  });
});

APIRouter.use('/projects', projectRoutes);

APIRouter.use('/tasks', taskRoutes);

export default APIRouter;
