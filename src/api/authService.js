import api from './axiosConfig'


export const authService = {

  login: (email, password) =>
    api.post('/auth/login', { email, password }),

  recoverPassword: (email) =>
    api.post('/auth/recover-password', { email }),

  verifyCode: (email, code) =>
    api.post('/auth/verify-code', { email, code }),

  resetPassword: (email, code, newPassword) =>
    api.post('/auth/reset-password', { email, code, newPassword }),
}
