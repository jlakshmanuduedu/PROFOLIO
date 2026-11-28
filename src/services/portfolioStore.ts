import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
} from 'firebase/firestore';
import {db, handleFirestoreError, OperationType} from '../firebase';
import type {PortfolioData} from '../types/portfolio';

export type MediaKind =
  | 'project_image'
  | 'about_photo'
  | 'achievement_photo'
  | 'achievement_cert'
  | 'education_marksheet'
  | 'education_cert'
  | 'certification_image'
  | 'resume';

export interface ContactInquiryRecord {
  id: string;
  name: string;
  email: string;
  category: string;
  subject: string;
  message: string;
  receivedAt: string;
}

const PORTFOLIO_DOC_PATH = 'portfolio_content/main';
const MEDIA_PREFIX = 'media://';

function parseMediaId(value: string | undefined): string | null {
  if (!value || !value.startsWith(MEDIA_PREFIX)) return null;
  const id = value.slice(MEDIA_PREFIX.length).trim();
  return /^[a-zA-Z0-9_-]{1,128}$/.test(id) ? id : null;
}

function detectMimeTypeFromDataUrl(
  dataUrl: string
): 'image/png' | 'image/jpeg' | 'image/webp' | 'application/pdf' {
  if (dataUrl.startsWith('data:image/png')) return 'image/png';
  if (dataUrl.startsWith('data:image/webp')) return 'image/webp';
  if (dataUrl.startsWith('data:application/pdf')) return 'application/pdf';
  return 'image/jpeg';
}

function collectMediaIds(data: Partial<PortfolioData>): string[] {
  const ids = new Set<string>();
  const addIfMedia = (val: string | undefined) => {
    const id = parseMediaId(val);
    if (id) ids.add(id);
  };

  addIfMedia(data.hero?.heroImage);
  addIfMedia(data.about?.photoUrl);
  addIfMedia(data.about?.illustrationUrl);

  if (Array.isArray(data.projects)) {
    data.projects.forEach((p) => addIfMedia(p.imageUrl));
  }
  if (Array.isArray(data.futureConcepts)) {
    data.futureConcepts.forEach((c) => addIfMedia(c.imageUrl));
  }
  if (Array.isArray(data.achievements)) {
    data.achievements.forEach((a) => {
      addIfMedia(a.photoUrl);
      addIfMedia(a.illustrationUrl);
      addIfMedia(a.certificateUrl);
    });
  }
  if (Array.isArray(data.education)) {
    data.education.forEach((e) => {
      addIfMedia(e.marksheetUrl);
      addIfMedia(e.certificateUrl);
    });
  }
  if (Array.isArray(data.certifications)) {
    data.certifications.forEach((c) => addIfMedia(c.imageUrl));
  }

  const resumeMediaId = (data as PortfolioData & {customResumeMediaId?: string}).customResumeMediaId;
  if (resumeMediaId && /^[a-zA-Z0-9_-]{1,128}$/.test(resumeMediaId)) {
    ids.add(resumeMediaId);
  }

  return Array.from(ids);
}

async function fetchMediaMap(mediaIds: string[]): Promise<Map<string, string>> {
  const map = new Map<string, string>();
  if (mediaIds.length === 0) return map;

  await Promise.all(
    mediaIds.map(async (id) => {
      const path = `portfolio_media/${id}`;
      try {
        const snap = await getDoc(doc(db, 'portfolio_media', id));
        if (snap.exists()) {
          const dataUrl = snap.data()?.dataUrl;
          if (typeof dataUrl === 'string' && dataUrl.startsWith('data:')) {
            map.set(id, dataUrl);
          }
        }
      } catch (error) {
        // Non-fatal if a specific media doc was deleted; log structured diagnostic
        console.warn(`Unable to resolve ${path}:`, error);
      }
    })
  );

  return map;
}

function hydrateWithMediaMap(
  raw: Partial<PortfolioData> & {customResumeMediaId?: string},
  mediaMap: Map<string, string>
): Partial<PortfolioData> {
  const resolveUrl = (val: string | undefined): string => {
    if (!val) return '';
    const id = parseMediaId(val);
    if (!id) return val;
    return mediaMap.get(id) || '';
  };

  const hydratedResumeDataUrl =
    raw.customResumeMediaId && mediaMap.has(raw.customResumeMediaId)
      ? mediaMap.get(raw.customResumeMediaId)
      : raw.customResumeDataUrl;

  return {
    ...raw,
    hero: raw.hero
      ? {
          ...raw.hero,
          heroImage: resolveUrl(raw.hero.heroImage) || raw.hero.heroImage,
        }
      : undefined,
    about: raw.about
      ? {
          ...raw.about,
          photoUrl: resolveUrl(raw.about.photoUrl),
          illustrationUrl: resolveUrl(raw.about.illustrationUrl) || raw.about.illustrationUrl,
        }
      : undefined,
    projects: Array.isArray(raw.projects)
      ? raw.projects.map((p) => ({
          ...p,
          imageUrl: resolveUrl(p.imageUrl) || p.imageUrl,
        }))
      : undefined,
    futureConcepts: Array.isArray(raw.futureConcepts)
      ? raw.futureConcepts.map((c) => ({
          ...c,
          imageUrl: resolveUrl(c.imageUrl) || c.imageUrl,
        }))
      : undefined,
    achievements: Array.isArray(raw.achievements)
      ? raw.achievements.map((a) => ({
          ...a,
          photoUrl: resolveUrl(a.photoUrl),
          illustrationUrl: resolveUrl(a.illustrationUrl) || a.illustrationUrl,
          certificateUrl: resolveUrl(a.certificateUrl),
        }))
      : undefined,
    education: Array.isArray(raw.education)
      ? raw.education.map((e) => ({
          ...e,
          marksheetUrl: resolveUrl(e.marksheetUrl),
          certificateUrl: resolveUrl(e.certificateUrl),
        }))
      : undefined,
    certifications: Array.isArray(raw.certifications)
      ? raw.certifications.map((c) => ({
          ...c,
          imageUrl: resolveUrl(c.imageUrl),
        }))
      : undefined,
    customResumeDataUrl: hydratedResumeDataUrl,
  };
}

export async function fetchPublicPortfolio(): Promise<Partial<PortfolioData> | null> {
  try {
    const snap = await getDoc(doc(db, 'portfolio_content', 'main'));
    if (!snap.exists()) return null;
    const raw = snap.data() as Partial<PortfolioData> & {customResumeMediaId?: string};
    const mediaIds = collectMediaIds(raw);
    const mediaMap = await fetchMediaMap(mediaIds);
    return hydrateWithMediaMap(raw, mediaMap);
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, PORTFOLIO_DOC_PATH);
  }
}

export async function uploadPortfolioMediaDoc(
  dataUrl: string,
  fileName: string,
  kind: MediaKind,
  ownerUid: string
): Promise<string> {
  const id = `med_${kind}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  const path = `portfolio_media/${id}`;
  const mimeType = detectMimeTypeFromDataUrl(dataUrl);

  try {
    await setDoc(doc(db, 'portfolio_media', id), {
      id,
      dataUrl,
      mimeType,
      fileName: fileName.slice(0, 180) || `${id}.bin`,
      kind,
      ownerId: ownerUid,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

// Keep deterministic in-memory cache of dataUrl -> mediaId so unchanged uploads are not re-written
const uploadedMediaCache = new Map<string, string>();

async function externalizeMediaField(
  value: string | undefined,
  kind: MediaKind,
  fileName: string,
  ownerUid: string
): Promise<string> {
  if (!value) return '';
  if (!value.startsWith('data:')) return value;

  const existingId = uploadedMediaCache.get(value);
  if (existingId) {
    return `${MEDIA_PREFIX}${existingId}`;
  }

  const newId = await uploadPortfolioMediaDoc(value, fileName, kind, ownerUid);
  uploadedMediaCache.set(value, newId);
  return `${MEDIA_PREFIX}${newId}`;
}

export async function saveOwnerPortfolio(
  portfolio: PortfolioData,
  ownerUid: string
): Promise<void> {
  const serializedHeroImage = await externalizeMediaField(
    portfolio.hero.heroImage,
    'project_image',
    'hero_visual',
    ownerUid
  );
  const serializedAboutPhoto = await externalizeMediaField(
    portfolio.about.photoUrl,
    'about_photo',
    'owner_portrait',
    ownerUid
  );

  const serializedProjects = await Promise.all(
    portfolio.projects.map(async (p) => ({
      ...p,
      imageUrl: await externalizeMediaField(
        p.imageUrl,
        'project_image',
        `project_${p.id}`,
        ownerUid
      ),
    }))
  );

  const serializedConcepts = await Promise.all(
    portfolio.futureConcepts.map(async (c) => ({
      ...c,
      imageUrl: await externalizeMediaField(
        c.imageUrl,
        'project_image',
        `concept_${c.id}`,
        ownerUid
      ),
    }))
  );

  const serializedAchievements = await Promise.all(
    portfolio.achievements.map(async (a) => ({
      ...a,
      photoUrl: await externalizeMediaField(
        a.photoUrl,
        'achievement_photo',
        `ach_photo_${a.id}`,
        ownerUid
      ),
      certificateUrl: await externalizeMediaField(
        a.certificateUrl,
        'achievement_cert',
        `ach_cert_${a.id}`,
        ownerUid
      ),
    }))
  );

  const serializedEducation = await Promise.all(
    portfolio.education.map(async (e) => ({
      ...e,
      marksheetUrl: await externalizeMediaField(
        e.marksheetUrl,
        'education_marksheet',
        `edu_marksheet_${e.id}`,
        ownerUid
      ),
      certificateUrl: await externalizeMediaField(
        e.certificateUrl,
        'education_cert',
        `edu_cert_${e.id}`,
        ownerUid
      ),
    }))
  );

  const serializedCerts = await Promise.all(
    portfolio.certifications.map(async (c) => ({
      ...c,
      imageUrl: await externalizeMediaField(
        c.imageUrl,
        'certification_image',
        `cert_${c.id}`,
        ownerUid
      ),
    }))
  );

  let customResumeMediaId: string | undefined;
  if (portfolio.customResumeDataUrl) {
    const ref = await externalizeMediaField(
      portfolio.customResumeDataUrl,
      'resume',
      portfolio.customResumeName || 'official_resume.pdf',
      ownerUid
    );
    customResumeMediaId = parseMediaId(ref) || undefined;
  }

  const payload: Record<string, unknown> = {
    hero: {
      name: portfolio.hero.name,
      professionalTitle: portfolio.hero.professionalTitle,
      ...(portfolio.hero.founderIdentity !== undefined
        ? {founderIdentity: portfolio.hero.founderIdentity}
        : {}),
      headline: portfolio.hero.headline,
      intro: portfolio.hero.intro,
      brandEcosystem: portfolio.hero.brandEcosystem,
      heroImage: serializedHeroImage,
    },
    about: {
      ...portfolio.about,
      photoUrl: serializedAboutPhoto,
    },
    achievements: serializedAchievements,
    skillCategories: portfolio.skillCategories,
    projects: serializedProjects,
    futureConcepts: serializedConcepts,
    vision: portfolio.vision,
    experiences: portfolio.experiences,
    education: serializedEducation,
    certifications: serializedCerts,
    contact: portfolio.contact,
    footer: portfolio.footer,
    updatedBy: ownerUid,
    updatedAt: serverTimestamp(),
  };

  if (portfolio.customResumeName) {
    payload.customResumeName = portfolio.customResumeName;
  }
  if (customResumeMediaId) {
    payload.customResumeMediaId = customResumeMediaId;
  }

  try {
    await setDoc(doc(db, 'portfolio_content', 'main'), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, PORTFOLIO_DOC_PATH);
  }
}

export async function submitPublicInquiry(input: {
  name: string;
  email: string;
  category: string;
  subject: string;
  message: string;
}): Promise<{id: string}> {
  const id = `inq_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  const path = `contact_inquiries/${id}`;
  try {
    await setDoc(doc(db, 'contact_inquiries', id), {
      id,
      name: input.name.trim().slice(0, 120),
      email: input.email.trim().slice(0, 254),
      category: input.category,
      subject: input.subject.trim().slice(0, 160),
      message: input.message.trim().slice(0, 3000),
      createdAt: serverTimestamp(),
    });
    return {id};
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function fetchOwnerInquiries(): Promise<ContactInquiryRecord[]> {
  const path = 'contact_inquiries';
  try {
    const q = query(
      collection(db, path),
      orderBy('createdAt', 'desc'),
      limit(100)
    );
    const snap = await getDocs(q);
    return snap.docs.map((docSnap) => {
      const data = docSnap.data();
      const createdAtVal = data.createdAt;
      let receivedAt = new Date().toISOString();
      if (createdAtVal instanceof Timestamp) {
        receivedAt = createdAtVal.toDate().toISOString();
      } else if (typeof createdAtVal === 'string') {
        receivedAt = createdAtVal;
      }
      return {
        id: String(data.id || docSnap.id),
        name: String(data.name || ''),
        email: String(data.email || ''),
        category: String(data.category || 'Other opportunities'),
        subject: String(data.subject || ''),
        message: String(data.message || ''),
        receivedAt,
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function deleteOwnerInquiry(id: string): Promise<void> {
  const path = `contact_inquiries/${id}`;
  try {
    await deleteDoc(doc(db, 'contact_inquiries', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
