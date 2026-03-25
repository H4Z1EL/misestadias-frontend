import api from './axiosConfig'

export const profileService = {
  getMyProfile: () =>
    api.get('/profiles/me'),

  updateProfile: (data) =>
    api.put('/profiles', data),

  getProfileByUserId: (userId) =>
    api.get(`/profiles/${userId}`),
}
