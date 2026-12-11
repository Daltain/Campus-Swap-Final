import {
  registerUser as registerUserService,
  loginUser as loginUserService,
  getCurrentUser as getCurrentUserService,
} from '../services/auth.service.js'

export async function register(req, res, next) {
  try {
    const { name, email, password, studentId, department } = req.body

    const result = await registerUserService({ name, email, password, studentId, department })

    res.status(201).json({
      success: true,
      message: 'Registration successful.',
      data: { user: result.user, token: result.token },
    })
  } catch (error) {
    next(error)
  }
}

export async function login(req, res, next) {
  try {
    const { email, password } = req.body

    const result = await loginUserService({ email, password })

    res.status(200).json({
      success: true,
      message: 'Login successful.',
      data: { user: result.user, token: result.token },
    })
  } catch (error) {
    next(error)
  }
}

export async function me(req, res, next) {
  try {
    const user = await getCurrentUserService(req.user.userId)

    res.status(200).json({
      success: true,
      message: 'User profile retrieved.',
      data: { user },
    })
  } catch (error) {
    next(error)
  }
}
