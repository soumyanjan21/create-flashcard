export const toBase64 = (file: File): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result
            ?.toString()
            .replace("data:", "")
            .replace(/^.+,/, "") as string);
    reader.onerror = (error) => reject(error);
  });
