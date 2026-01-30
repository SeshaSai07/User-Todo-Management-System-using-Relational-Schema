import { supabase } from '../config/supabaseClient.js';
import bcrypt from 'bcrypt';
import { validationResult } from 'express-validator';

export const signupUser = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty())
      return res.status(400).json({ errors: errors.array() });

    const { name, email, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);

    const { data, error } = await supabase
      .from('users')
      .insert([{ name, email, password: hashedPassword }])
      .select()
      .single();

    if (error) throw error;

    res.status(201).json({
      message: 'User registered successfully',
      data
    });
  } catch (err) {
    next(err);
  }
};

export const deleteUser = async (req, res, next) => {
  try {
    const { error } = await supabase
      .from('users')
      .delete()
      .eq('id', req.params.userId);

    if (error) throw error;

    res.json({
      message: 'User deleted successfully (Todos deleted via CASCADE)'
    });
  } catch (err) {
    next(err);
  }
};
