import {   
  signUp as signUpUser,
  logIn as logInUser
} from '../services/authService.js';

export async function signup(req, res, next){
  try {
    const user = await signUpUser(req.body);
    res.status(201).json(user);
  } catch (error) {
    next(error);
  }
};

export async function login(req, res, next){
  try {
    const { email, password } = req.body;
    const result = await logInUser(email, password);
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

