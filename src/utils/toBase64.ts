export const toBase64 = (file: File): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    const fileType = file.name.split(".").pop() || "";
    reader.onload = () =>
      resolve(
        (() => {
          const file = reader.result
            ?.toString()
            .replace("data:", "")
            .replace(/^.+,/, "") as string;
          return fileType === "svg"
            ? `data:image/svg+xml;base64,${file}`
            : `data:image/*;base64,${file}`;
        })()
      );
    reader.onerror = (error) => reject(error);
  });
