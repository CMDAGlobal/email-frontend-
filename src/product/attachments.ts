export interface AttachmentPayload {
  filename: string;
  contentType: string;
  content: string;
  sizeBytes: number;
}

export const MAX_ATTACHMENTS = 5;
export const MAX_ATTACHMENT_BYTES = 5 * 1024 * 1024;

function bytesToBase64(bytes: Uint8Array): string {
  const chunk = 0x8000;
  let binary = '';
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return btoa(binary);
}

export async function readAttachmentFiles(
  fileList: FileList | null,
  existing: AttachmentPayload[],
): Promise<AttachmentPayload[]> {
  if (!fileList?.length) return existing;
  const next = [...existing];
  for (const file of Array.from(fileList)) {
    if (next.length >= MAX_ATTACHMENTS) {
      throw new Error(`Maximum ${MAX_ATTACHMENTS} attachments allowed per email`);
    }
    const totalBytes = next.reduce((sum, a) => sum + a.sizeBytes, 0) + file.size;
    if (totalBytes > MAX_ATTACHMENT_BYTES) {
      throw new Error('Total attachment size cannot exceed 5 MB');
    }
    if (file.size === 0) {
      throw new Error(`File "${file.name}" is empty`);
    }
    const buf = new Uint8Array(await file.arrayBuffer());
    next.push({
      filename: file.name,
      contentType: file.type || 'application/octet-stream',
      content: bytesToBase64(buf),
      sizeBytes: file.size,
    });
  }
  return next;
}

export function serializeAttachments(items: AttachmentPayload[]) {
  return items.map(({ filename, contentType, content }) => ({ filename, contentType, content }));
}
