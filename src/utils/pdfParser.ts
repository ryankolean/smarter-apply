export async function extractTextFromPDF(file: File): Promise<string> {
  try {
    const arrayBuffer = await file.arrayBuffer();
    const uint8Array = new Uint8Array(arrayBuffer);

    let text = '';
    let isInTextBlock = false;
    let currentText = '';

    for (let i = 0; i < uint8Array.length - 1; i++) {
      if (uint8Array[i] === 0x42 && uint8Array[i + 1] === 0x54) {
        isInTextBlock = true;
        i++;
        continue;
      }

      if (uint8Array[i] === 0x45 && uint8Array[i + 1] === 0x54) {
        isInTextBlock = false;
        if (currentText.trim()) {
          text += currentText.trim() + ' ';
        }
        currentText = '';
        i++;
        continue;
      }

      if (isInTextBlock) {
        if (uint8Array[i] === 0x28) {
          let j = i + 1;
          let textContent = '';
          while (j < uint8Array.length && uint8Array[j] !== 0x29) {
            if (uint8Array[j] >= 32 && uint8Array[j] <= 126) {
              textContent += String.fromCharCode(uint8Array[j]);
            } else if (uint8Array[j] === 0x0A || uint8Array[j] === 0x0D) {
              textContent += '\n';
            }
            j++;
          }
          if (textContent.trim()) {
            currentText += textContent + ' ';
          }
          i = j;
        }
      }
    }

    if (text.trim().length < 100) {
      throw new Error('Could not extract sufficient text from PDF. Please try copy-pasting the content instead, or ensure the PDF contains selectable text.');
    }

    return text.trim();
  } catch (error) {
    console.error('Error parsing PDF:', error);
    if (error instanceof Error && error.message.includes('Could not extract')) {
      throw error;
    }
    throw new Error('Failed to parse PDF file. This PDF may be scanned or image-based. Please copy and paste the text content instead.');
  }
}
