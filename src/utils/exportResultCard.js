import * as htmlToImage from "html-to-image";

export async function exportResultCard(element) {
  if (!element) return;

  try {
    const dataUrl =
      await htmlToImage.toPng(element, {
        cacheBust: true,
        pixelRatio: 2,
      });

    const link =
      document.createElement("a");

    link.download =
      "polygpa-result.png";

    link.href = dataUrl;

    link.click();

  } catch (err) {
    console.error(
      "Export failed:",
      err
    );
  }
}