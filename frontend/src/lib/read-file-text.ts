/**
 * Reads an uploaded file as text. UTF-8 first (with or without a BOM); a file
 * that is not valid UTF-8 is read as windows-1250, the encoding Serbian and
 * other Central European banks export their statements in.
 * shortcut: windows-1251 (Cyrillic) exports are not detected, add a choice when a bank needs it.
 */
export async function readFileText(file: Blob): Promise<string> {
  const bytes = await file.arrayBuffer();
  try {
    return new TextDecoder('utf-8', { fatal: true }).decode(bytes);
  } catch {
    return new TextDecoder('windows-1250').decode(bytes);
  }
}
