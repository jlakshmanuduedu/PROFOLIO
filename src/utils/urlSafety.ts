export function getSafeExternalUrl(rawUrl: string | undefined): string | null {
  if (!rawUrl) return null;
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

export function getSafeAssetOrExternalUrl(rawUrl: string | undefined): string | null {
  if (!rawUrl) return null;
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  // Allow safe uploaded raster images or PDFs encoded as data URLs (never SVG/HTML)
  if (/^data:image\/(png|jpeg|jpg|webp);base64,[A-Za-z0-9+/=]+$/i.test(trimmed)) {
    return trimmed;
  }
  if (/^data:application\/pdf;base64,[A-Za-z0-9+/=]+$/i.test(trimmed)) {
    return trimmed;
  }
  // Allow relative local assets
  if (trimmed.startsWith('/src/assets/')) {
    return trimmed;
  }
  return getSafeExternalUrl(trimmed);
}

export function getSafeMailtoUrl(email: string): string | null {
  const trimmed = email.trim();
  if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed)) {
    return null;
  }
  return `mailto:${encodeURIComponent(trimmed)}`;
}

export function getSafeTelUrl(rawPhone: string | undefined): string | null {
  if (!rawPhone) return null;
  const cleaned = rawPhone.trim().replace(/[^\d+]/g, '');
  const digits = cleaned.replace(/\D/g, '');
  if (digits.length < 7 || digits.length > 15) {
    return null;
  }
  return `tel:${cleaned.startsWith('+') ? cleaned : `+${digits}`}`;
}

export function getSafeWhatsAppUrl(rawValue: string | undefined): string | null {
  if (!rawValue) return null;
  const trimmed = rawValue.trim();
  if (!trimmed) return null;
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
    try {
      const parsed = new URL(trimmed);
      if (
        (parsed.protocol === 'https:' || parsed.protocol === 'http:') &&
        (parsed.hostname.endsWith('whatsapp.com') || parsed.hostname === 'wa.me')
      ) {
        return parsed.toString();
      }
    } catch {
      return null;
    }
    return null;
  }
  // Allow plain phone number digits (with optional +)
  const digits = trimmed.replace(/[^\d]/g, '');
  if (digits.length >= 7 && digits.length <= 15) {
    return `https://wa.me/${digits}`;
  }
  return null;
}

export function percentToLabel(percent: number): 'Foundational' | 'Intermediate' | 'Proficient' | 'Advanced' {
  if (percent >= 85) return 'Advanced';
  if (percent >= 65) return 'Proficient';
  if (percent >= 45) return 'Intermediate';
  return 'Foundational';
}
