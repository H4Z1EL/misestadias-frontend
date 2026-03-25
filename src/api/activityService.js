import api from './axiosConfig'

export const activityService = {
  create: (data) =>
    api.post('/activities', data),

  getByStudent: (studentId) =>
    api.get(`/activities/student/${studentId}`),

  getById: (activityId) =>
    api.get(`/activities/${activityId}`),

  updateStatus: (activityId, status) =>
    api.put(`/activities/${activityId}/status`, { status }),

  getComments: (activityId) =>
    api.get(`/activities/${activityId}/comments`),

  addComment: (activityId, content) =>
    api.post(`/activities/${activityId}/comments`, { content }),
}
