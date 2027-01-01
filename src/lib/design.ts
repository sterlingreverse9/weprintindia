import { z } from 'zod';
export const MAX_DESIGN_BYTES = 10 * 1024 * 1024;
export function fileError(file: { size: number; type: string }) {
  if (!['image/png', 'image/jpeg'].includes(file.type)) return 'Choose a PNG or JPG image.';
  if (file.size > MAX_DESIGN_BYTES) return 'Your image must be 10 MB or smaller.';
  return null;
}
export function lowResolution(width: number, height: number, scale: number) {
  return width / (10 * scale) < 150 || height / (10 * scale) < 150;
}
export const orderSchema = z.object({
  name: z.string().trim().min(2, 'Enter your full name.').max(100),
  phone: z.string().trim().regex(/^(?:\+91[ -]?)?[6-9]\d{9}$/, 'Enter a valid 10-digit Indian mobile number.'),
  address: z.string().trim().min(10, 'Enter your complete delivery address.').max(500),
  quantity: z.number().int().min(1).max(1000),
  rights: z.literal(true, { error: 'Please confirm you have the rights to use this image.' }),
});
export type DesignPreferences = { color: string; size: string };
// The only browser persistence boundary. Uploaded files and customer details are never stored.
export const designPreferences = {
  read(): DesignPreferences | null {
    try { const raw = localStorage.getItem('weprintindia-preferences'); if (!raw) return null; return z.object({color:z.string(),size:z.string()}).parse(JSON.parse(raw)); } catch { return null; }
  },
  save(value: DesignPreferences) { try { localStorage.setItem('weprintindia-preferences', JSON.stringify(value)); } catch { /* Preview still usable when storage is unavailable. */ } },
};
