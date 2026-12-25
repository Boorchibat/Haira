
import { getData, postData } from "../getDatafromBackend";

export interface GiftOption {
  name: string;
  image: string;
}

export interface GiftPayload {
  question: string;
  options: GiftOption[];
  selectedOption?: string | null;
}

export interface Gift extends GiftPayload {
  _id: string;
  createdAt: string;
  updatedAt: string;
}

export const getGifts = () => {
  return getData<Gift[]>("/gifts");
};

export const createGift = (payload: GiftPayload) => {
  return postData<Gift, GiftPayload>("/gifts", payload);
};
