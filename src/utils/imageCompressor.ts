import imageCompression from 'browser-image-compression';

export interface CompressionOptions {
  /** 最大宽度/高度 (px) */
  maxWidthOrHeight?: number;
  /** 最大文件大小 (MB) */
  maxSizeMB?: number;
  /** 输出格式 */
  fileType?: string;
  /** 输出质量 (0-1) */
  initialQuality?: number;
}

const DEFAULT_OPTIONS: CompressionOptions = {
  maxWidthOrHeight: 1920,
  maxSizeMB: 1,
  fileType: 'image/jpeg',
  initialQuality: 0.8,
};

/**
 * 压缩图片
 * @param file - 图片文件或 File 对象
 * @param options - 压缩选项
 * @returns 压缩后的 File 对象
 */
export async function compressImage(
  file: File,
  options: CompressionOptions = {}
): Promise<File> {
  const opts = { ...DEFAULT_OPTIONS, ...options };

  try {
    const compressedFile = await imageCompression(file, {
      maxSizeMB: opts.maxSizeMB!,
      maxWidthOrHeight: opts.maxWidthOrHeight!,
      useWebWorker: true,
      fileType: opts.fileType,
      initialQuality: opts.initialQuality,
    });

    return compressedFile;
  } catch (error) {
    console.error('图片压缩失败:', error);
    // 如果压缩失败，返回原始文件
    return file;
  }
}

/**
 * 将 File 对象转换为 Base64 字符串
 * @param file - 图片文件
 * @returns Base64 字符串
 */
export function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
  });
}

/**
 * 压缩并转换为 Base64（一步操作）
 * @param file - 图片文件
 * @param options - 压缩选项
 * @returns Base64 字符串
 */
export async function compressAndConvertToBase64(
  file: File,
  options: CompressionOptions = {}
): Promise<string> {
  const compressed = await compressImage(file, options);
  return fileToBase64(compressed);
}
