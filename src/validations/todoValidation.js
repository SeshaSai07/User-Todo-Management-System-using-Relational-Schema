import { body } from 'express-validator';

export const createTodoValidation = [
  body('title').notEmpty().withMessage('Title is required'),
  body('userId').notEmpty().withMessage('User ID is required')
];
