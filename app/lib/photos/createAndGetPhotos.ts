
import { getData, postData } from "../getDatafromBackend";

export interface PhotoPayload {
  url: string;
  publicId: string;
  caption?: string;
}

export interface Photo extends PhotoPayload {
  _id: string;
  createdAt: string;
  updatedAt: string;
}

export const getPhotos = () => {
  return getData<Photo[]>("/photos");
};

export const createPhoto = (payload: PhotoPayload) => {
  return postData<Photo, PhotoPayload>("/photos", payload);
};
