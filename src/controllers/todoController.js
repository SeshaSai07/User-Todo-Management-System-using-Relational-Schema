import { supabase } from '../config/supabaseClient.js';
import { validationResult } from 'express-validator';

export const createTodo = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty())
      return res.status(400).json({ errors: errors.array() });

    const { title, description, userId } = req.body;

    const { data, error } = await supabase
      .from('todos')
      .insert([{ title, description, user_id: userId }])
      .select()
      .single();

    if (error) throw error;

    res.status(201).json({
      message: 'Todo created successfully',
      data
    });
  } catch (err) {
    next(err);
  }
};

export const getUserTodos = async (req, res, next) => {
  try {
    const { data, error } = await supabase
      .from('todos')
      .select('*')
      .eq('user_id', req.params.userId);

    if (error) throw error;

    res.json(data);
  } catch (err) {
    next(err);
  }
};

export const updateTodo = async (req, res, next) => {
  try {
    const { data, error } = await supabase
      .from('todos')
      .update(req.body)
      .eq('id', req.params.todoId)
      .select()
      .single();

    if (error) throw error;

    res.json({
      message: 'Todo updated successfully',
      data
    });
  } catch (err) {
    next(err);
  }
};

export const deleteTodo = async (req, res, next) => {
  try {
    const { error } = await supabase
      .from('todos')
      .delete()
      .eq('id', req.params.todoId);

    if (error) throw error;

    res.json({ message: 'Todo deleted successfully' });
  } catch (err) {
    next(err);
  }
};
