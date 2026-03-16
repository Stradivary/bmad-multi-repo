import axios from 'axios';
import type { LoginFormData, RegisterPayload } from 'types/user';

const API_URL = process.env.REACT_APP_API_URL || 'https://bmad-multi-repo.vercel.app';

const toErrorMessage = (error: unknown) => {
  if (axios.isAxiosError<{ error?: string }>(error)) {
    return error.response?.data?.error || error.message;
  }

  return 'Terjadi kesalahan pada server';
};

export const authService = {
  login: async ({ email, password }: LoginFormData) => {
    try {
      const res = await axios.post(
        `${API_URL}/api/auth/login`,
        {
          email,
          password,
        },
        {
          withCredentials: true,
        }
      );

      return res.data;
    } catch (error) {
      throw new Error(toErrorMessage(error));
    }
  },

  register: async ({ name, gender, address, email, phoneNumber, password, fileUrl }: RegisterPayload) => {
    try {
      const res = await axios.post(
        `${API_URL}/api/auth/register`,
        {
          name,
          gender,
          address,
          email,
          phoneNumber,
          password,
          fileUrl,
        },
        {
          withCredentials: true,
        }
      );

      return res.data;
    } catch (error) {
      throw new Error(toErrorMessage(error));
    }
  },
};
