const VIDEO_FILE_PATTERN =
  /\.(mp4|mov|m4v|avi|mkv|webm|mpeg|mpg|wmv|flv|3gp|m2ts)$/i;

export function isVideoFile(file: File) {
  return file.type.startsWith("video/") || VIDEO_FILE_PATTERN.test(file.name);
}

export function splitFileName(fileName: string) {
  const extensionIndex = fileName.lastIndexOf(".");

  if (extensionIndex <= 0) {
    return {
      basename: fileName,
      extension: "",
    };
  }

  return {
    basename: fileName.slice(0, extensionIndex),
    extension: fileName.slice(extensionIndex),
  };
}

export function normalizeFileName(input: string, originalName: string) {
  const trimmed = input.trim();

  if (!trimmed) {
    return "";
  }

  const { extension } = splitFileName(originalName);

  if (!extension || trimmed.toLowerCase().endsWith(extension.toLowerCase())) {
    return trimmed;
  }

  return `${trimmed}${extension}`;
}

export function downloadRenamedFile(file: File, nextName: string) {
  const renamedFile = new File([file], nextName, { type: file.type });
  const objectUrl = URL.createObjectURL(renamedFile);
  const anchor = document.createElement("a");

  anchor.href = objectUrl;
  anchor.download = renamedFile.name;
  anchor.style.display = "none";

  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);

  window.setTimeout(() => {
    URL.revokeObjectURL(objectUrl);
  }, 1000);
}

export function sleep(ms: number) {
  return new Promise((resolve) => {
    window.setTimeout(resolve, ms);
  });
}
