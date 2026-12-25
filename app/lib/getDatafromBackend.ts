
import { axiosInstance } from "../lib/axios-instance";

// GET request
export const getData = async <T>(
  endpoint: string
): Promise<T> => {
  const { data } = await axiosInstance.get<T>(endpoint);
  return data;
};

// POST request
export const postData = async <T, D>(
  endpoint: string,
  payload: D
): Promise<T> => {
  const { data } = await axiosInstance.post<T>(endpoint, payload);
  return data;
};
