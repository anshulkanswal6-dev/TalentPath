import { PDFParse } from 'pdf-parse';
import mammoth from 'mammoth';

export interface ParsedResume {
  text: string;
  metadata?: {
    pageCount?: number;
    author?: string;
  };
}

export async function parseDocument(fileBuffer: Buffer, mimeType: string): Promise<ParsedResume> {
  try {
    if (mimeType === 'application/pdf') {
      const parser = new PDFParse({ data: new Uint8Array(fileBuffer) });

      try {
        const [textResult, infoResult] = await Promise.all([
          parser.getText(),
          parser.getInfo(),
        ]);

        return {
          text: textResult.text,
          metadata: {
            pageCount: infoResult.total,
            author: infoResult.info?.Author,
          },
        };
      } finally {
        await parser.destroy();
      }
    } else if (
      mimeType === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' || 
      mimeType === 'application/msword'
    ) {
      const result = await mammoth.extractRawText({ buffer: fileBuffer });
      return {
        text: result.value,
      };
    } else if (mimeType === 'text/plain') {
      return {
        text: fileBuffer.toString('utf-8'),
      };
    }
    
    throw new Error(`Unsupported file type: ${mimeType}`);
  } catch (error) {
    console.error('Error parsing document:', error);
    throw new Error('Failed to parse document content');
  }
}
