import api from './api';

const API_VERSION = 'v1';

export const getPessoas = () => api.get(`/${API_VERSION}/pessoas`);
export const getPessoaById = (id) => api.get(`/${API_VERSION}/pessoas/${id}`);
export const createPessoa = (pessoa) => api.post(`/${API_VERSION}/pessoas`, pessoa);
export const updatePessoa = (id, pessoa) => api.put(`/${API_VERSION}/pessoas/${id}`, pessoa);
export const deletePessoa = (id) => api.delete(`/${API_VERSION}/pessoas/${id}`);
export const login = (credentials) => api.post('/auth/login', credentials);