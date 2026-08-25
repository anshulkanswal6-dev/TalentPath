export interface FileMetadata {
  filename: string;
  mimeType: string;
  size: number;
}

export interface StorageProvider {
  /**
   * Upload a file and return the public or accessible URL
   */
  upload(file: Buffer, metadata: FileMetadata): Promise<string>;
  
  /**
   * Delete a file by its URL or key
   */
  delete(url: string): Promise<void>;
  
  /**
   * Get a temporary signed URL for private files
   */
  getSignedUrl(url: string, expiresInMinutes?: number): Promise<string>;
}

export abstract class BaseStorageProvider implements StorageProvider {
  abstract upload(file: Buffer, metadata: FileMetadata): Promise<string>;
  abstract delete(url: string): Promise<void>;
  
  async getSignedUrl(url: string, _expiresInMinutes: number = 60): Promise<string> {
    // Default implementation just returns the URL (assumes public access)
    return url;
  }
}
