import { Directory, File, Paths } from 'expo-file-system';
import { ImageManipulator, SaveFormat } from 'expo-image-manipulator';
import {
  getCameraPermissionsAsync,
  type ImagePickerAsset,
  launchCameraAsync,
  launchImageLibraryAsync,
  requestCameraPermissionsAsync,
} from 'expo-image-picker';

import { limits } from '@/shared/styles/tokens';

export type PickedPhoto = {
  uri: string;
  width: number;
  height: number;
};

const JPEG_QUALITY = 0.9;

const photoDirectory = new Directory(Paths.document, 'photos');

const toPicked = (assets: ImagePickerAsset[]): PickedPhoto[] =>
  assets.map(({ uri, width, height }) => ({ uri, width, height }));

export const pickPhotos = async () => {
  const result = await launchImageLibraryAsync({
    mediaTypes: ['images'],
    allowsMultipleSelection: true,
    orderedSelection: true,
  });

  if (result.canceled) return [];
  return toPicked(result.assets);
};

export const requestCamera = async () => {
  const { granted } = await requestCameraPermissionsAsync();
  return granted;
};

export const checkCamera = async () => {
  const { granted } = await getCameraPermissionsAsync();
  return granted;
};

export const takePhoto = async () => {
  const result = await launchCameraAsync({ mediaTypes: ['images'] });

  if (result.canceled) return [];
  return toPicked(result.assets);
};

const getResize = ({ width, height }: PickedPhoto) => {
  if (Math.max(width, height) <= limits.photoLongEdge) return undefined;
  if (width >= height) return { width: limits.photoLongEdge };
  return { height: limits.photoLongEdge };
};

const shrinkPhoto = async (photo: PickedPhoto) => {
  const size = getResize(photo);
  if (!size) return photo.uri;

  const image = await ImageManipulator.manipulate(photo.uri)
    .resize(size)
    .renderAsync();
  const result = await image.saveAsync({
    compress: JPEG_QUALITY,
    format: SaveFormat.JPEG,
  });
  return result.uri;
};

export const keepPhoto = async (photo: PickedPhoto) => {
  photoDirectory.create({ idempotent: true });

  const source = new File(await shrinkPhoto(photo));
  const id = Math.random().toString(36).slice(2, 8);
  const target = new File(photoDirectory, `${Date.now()}-${id}-${source.name}`);
  source.copySync(target);

  return target.uri;
};

export const deletePhoto = (uri: string) => {
  const file = new File(uri);
  if (file.exists) file.delete();
};

export const listPhotoFiles = () => {
  if (!photoDirectory.exists) return [];
  return photoDirectory.list().filter((item) => item instanceof File);
};

export const getPhotoUsage = () => {
  const files = listPhotoFiles();
  const bytes = files.reduce((sum, file) => sum + file.size, 0);
  return { count: files.length, bytes };
};
