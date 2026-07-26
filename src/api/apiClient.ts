import { AxiosInstance } from './CreateApi';
import { endpoints } from './endpoints';

export const apiClient = {
  auth: {
    login: <Treq, Tres>(data: Treq) =>
      AxiosInstance.post<Tres>(endpoints.auth.login, data),
    signup: <Treq, Tres>(data: Treq) =>
      AxiosInstance.post<Tres>(endpoints.auth.signUp, data),
    forgegetPass: <Treq, Tres>(data: Treq) =>
      AxiosInstance.post<Tres>(endpoints.auth.forgetPass, data),
  },
};
