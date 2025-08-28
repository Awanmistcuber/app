import axios from "axios";

const BASE = (process.env.REACT_APP_BACKEND_URL || "") + "/api";

export const api = {
  getHero: () => axios.get(`${BASE}/hero`).then(r => r.data),
  getSkills: () => axios.get(`${BASE}/skills`).then(r => r.data),
  getProjects: () => axios.get(`${BASE}/projects`).then(r => r.data),
  getGallery: () => axios.get(`${BASE}/gallery`).then(r => r.data),
  getGalleryPhotos: (category) => axios.get(`${BASE}/gallery/photos`, { params: { category } }).then(r => r.data),
  postContact: (payload) => axios.post(`${BASE}/contact`, payload).then(r => r.data),
};