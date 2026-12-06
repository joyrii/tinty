import { Directory, File, Paths } from 'expo-file-system';
import {
  getCameraPermissionsAsync,
  launchCameraAsync,
  launchImageLibraryAsync,
  requestCameraPermissionsAsync,
} from 'expo-image-picker';

const photoDirectory = new Directory(Paths.document, 'photos');

export const pickPhotos = async () => {
  const result = await launchImageLibraryAsync({
    mediaTypes: ['images'],
    allowsMultipleSelection: true,
    orderedSelection: true,
  });

  if (result.canceled) return [];
  return result.assets.map((asset) => asset.uri);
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
  return result.assets.map((asset) => asset.uri);
};

export const keepPhoto = (uri: string) => {
  photoDirectory.create({ idempotent: true });

  const source = new File(uri);
  const target = new File(photoDirectory, `${Date.now()}-${source.name}`);
  source.copySync(target);

  return target.uri;
};

export const deletePhoto = (uri: string) => {
  const file = new File(uri);
  if (file.exists) file.delete();
};
