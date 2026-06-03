import { useDownloadFile } from '@flypeng/tool/browser';
import { domToPng } from 'modern-screenshot';

export const useHtml2Image = async (element: Element, name: string) => {
  try {
    const width = element.scrollWidth;
    const height = element.scrollHeight;
    const imageUrl = await domToPng(element, {
      width,
      height,
      quality: 1,
      scale: 2,
    });
    const image = new Image(width, height);
    image.src = imageUrl;
    await useDownloadFile(imageUrl, name);
  } catch (error) {
    console.error('[useHtml2Image] Failed to capture or download image:', error);
  }
};
