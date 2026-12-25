
import { getData, postData } from "../getDatafromBackend";

export interface FormPayload {
  answer: string;
  done?: boolean;
}

export interface Form extends FormPayload {
  _id: string;
  createdAt: string;
  updatedAt: string;
}

export const getForms = () => {
  return getData<Form[]>("/form");
};

export const createForm = (payload: FormPayload) => {
  return postData<Form, FormPayload>("/form", payload);
};
