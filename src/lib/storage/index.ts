import { StorageProvider } from './provider';
import { LocalStorageProvider } from './local';

// In a real app, we would have an S3StorageProvider as well
// import { S3StorageProvider } from './s3';

let storage: StorageProvider;

export function getStorage(): StorageProvider {
  if (storage) return storage;

  const provider = process.env.STORAGE_PROVIDER || 'local';

  switch (provider) {
    case 's3':
      // return new S3StorageProvider();
      console.warn('S3 provider not implemented, falling back to local');
      storage = new LocalStorageProvider();
      break;
    case 'local':
    default:
      storage = new LocalStorageProvider();
      break;
  }

  return storage;
}
