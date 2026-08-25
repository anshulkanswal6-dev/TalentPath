import { BaseStorageProvider, FileMetadata } from './provider';
import fs from 'fs';
import path from 'path';
import { v4 as uuidv4 } from 'uuid';

export class LocalStorageProvider extends BaseStorageProvider {
  private uploadDir: string;

  constructor() {
    super();
    this.uploadDir = process.env.STORAGE_LOCAL_PATH || './public/uploads';
    
    if (!fs.existsSync(this.uploadDir)) {
      fs.mkdirSync(this.uploadDir, { recursive: true });
    }
  }

  async upload(file: Buffer, metadata: FileMetadata): Promise<string> {
    const ext = path.extname(metadata.filename);
    const uniqueName = `${uuidv4()}${ext}`;
    const filePath = path.join(this.uploadDir, uniqueName);
    
    await fs.promises.writeFile(filePath, file);
    
    // Return relative URL for Next.js public directory
    return `/uploads/${uniqueName}`;
  }

  async delete(url: string): Promise<void> {
    try {
      const filename = path.basename(url);
      const filePath = path.join(this.uploadDir, filename);
      if (fs.existsSync(filePath)) {
        await fs.promises.unlink(filePath);
      }
    } catch (error) {
      console.error('Error deleting local file:', error);
    }
  }
}
