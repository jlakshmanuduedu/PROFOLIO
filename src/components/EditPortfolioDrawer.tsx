import {Upload, X} from 'lucide-react';
import {useState} from 'react';
import type {
  AboutData,
  AchievementItem,
  AchievementTier,
  CertificateCategory,
  CertificationItem,
  ContactData,
  EducationItem,
  ExperienceItem,
  FutureConceptItem,
  HeroData,
  PortfolioData,
  ProjectDomain,
  ProjectItem,
  ProjectStage,
  VisionData,
} from '../types/portfolio';
import {compressImageFile, readDocumentFileForCloud} from '../utils/imageCompression';

export type EditorModalTarget =
  | {type: 'hero'}
  | {type: 'about'}
  | {type: 'achievement'; item: AchievementItem | null}
  | {type: 'vision'}
  | {type: 'contact'}
  | {type: 'project'; item: ProjectItem | null}
  | {type: 'concept'; item: FutureConceptItem | null}
  | {type: 'experience'; item: ExperienceItem | null}
  | {type: 'education'; item: EducationItem | null}
  | {type: 'certification'; item: CertificationItem | null}
  | null;

interface EditPortfolioModalProps {
  target: EditorModalTarget;
  portfolio: PortfolioData;
  onClose: () => void;
  onUpdateHero: (hero: HeroData) => void;
  onUpdateAbout: (about: AboutData) => void;
  onSaveAchievement: (achievement: AchievementItem) => void;
  onUpdateVision: (vision: VisionData) => void;
  onUpdateContact: (contact: ContactData) => void;
  onSaveProject: (project: ProjectItem) => void;
  onSaveConcept: (concept: FutureConceptItem) => void;
  onSaveExperience: (exp: ExperienceItem) => void;
  onSaveEducation: (edu: EducationItem) => void;
  onSaveCertification: (cert: CertificationItem) => void;
}

const ALL_DOMAINS: ProjectDomain[] = [
  'AI',
  'Healthcare',
  'Agriculture',
  'Education',
  'Sustainability',
];

const CERT_CATEGORIES: CertificateCategory[] = [
  'Competitions',
  'Sports',
  'Technical Certifications',
  'Achievements',
];

export default function EditPortfolioModal({
  target,
  portfolio,
  onClose,
  onUpdateHero,
  onUpdateAbout,
  onSaveAchievement,
  onUpdateVision,
  onUpdateContact,
  onSaveProject,
  onSaveConcept,
  onSaveExperience,
  onSaveEducation,
  onSaveCertification,
}: EditPortfolioModalProps) {
  if (!target) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="glass-panel relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-[#0A1329] p-6 sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          aria-label="Close editor"
          onClick={onClose}
          className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        {target.type === 'hero' && (
          <HeroEditorForm
            initial={portfolio.hero}
            onSave={(val) => {
              onUpdateHero(val);
              onClose();
            }}
            onCancel={onClose}
          />
        )}

        {target.type === 'about' && (
          <AboutEditorForm
            initial={portfolio.about}
            onSave={(val) => {
              onUpdateAbout(val);
              onClose();
            }}
            onCancel={onClose}
          />
        )}

        {target.type === 'achievement' && (
          <AchievementEditorForm
            initial={target.item}
            onSave={(val) => {
              onSaveAchievement(val);
              onClose();
            }}
            onCancel={onClose}
          />
        )}

        {target.type === 'vision' && (
          <VisionEditorForm
            initial={portfolio.vision}
            onSave={(val) => {
              onUpdateVision(val);
              onClose();
            }}
            onCancel={onClose}
          />
        )}

        {target.type === 'contact' && (
          <ContactEditorForm
            initial={portfolio.contact}
            onSave={(val) => {
              onUpdateContact(val);
              onClose();
            }}
            onCancel={onClose}
          />
        )}

        {target.type === 'project' && (
          <ProjectEditorForm
            initial={target.item}
            onSave={(val) => {
              onSaveProject(val);
              onClose();
            }}
            onCancel={onClose}
          />
        )}

        {target.type === 'concept' && (
          <ConceptEditorForm
            initial={target.item}
            onSave={(val) => {
              onSaveConcept(val);
              onClose();
            }}
            onCancel={onClose}
          />
        )}

        {target.type === 'experience' && (
          <ExperienceEditorForm
            initial={target.item}
            onSave={(val) => {
              onSaveExperience(val);
              onClose();
            }}
            onCancel={onClose}
          />
        )}

        {target.type === 'education' && (
          <EducationEditorForm
            initial={target.item}
            onSave={(val) => {
              onSaveEducation(val);
              onClose();
            }}
            onCancel={onClose}
          />
        )}

        {target.type === 'certification' && (
          <CertificationEditorForm
            initial={target.item}
            onSave={(val) => {
              onSaveCertification(val);
              onClose();
            }}
            onCancel={onClose}
          />
        )}
      </div>
    </div>
  );
}

function readLocalFileSafely(
  file: File,
  allowedTypes: string[],
  onSuccess: (dataUrl: string) => void,
  onError: (msg: string) => void
) {
  if (!allowedTypes.includes(file.type)) {
    onError('Unsupported file format. Please upload PNG, JPG, WEBP, or PDF.');
    return;
  }
  const task =
    file.type === 'application/pdf'
      ? readDocumentFileForCloud(file).then((r) => r.dataUrl)
      : compressImageFile(file).then((r) => r.dataUrl);

  task
    .then((dataUrl) => onSuccess(dataUrl))
    .catch((err) => onError(err instanceof Error ? err.message : 'Unable to process selected file.'));
}

function HeroEditorForm({
  initial,
  onSave,
  onCancel,
}: {
  initial: HeroData;
  onSave: (v: HeroData) => void;
  onCancel: () => void;
}) {
  const [form, setForm] = useState<HeroData>(initial);
  const [uploadError, setUploadError] = useState<string | null>(null);
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSave(form);
      }}
      className="space-y-4"
    >
      <h2 className="font-display text-lg font-bold text-white">Edit Hero Section</h2>
      <Field label="Full Name" value={form.name} onChange={(v) => setForm({...form, name: v})} />
      <Field
        label="Professional Title"
        value={form.professionalTitle}
        onChange={(v) => setForm({...form, professionalTitle: v})}
      />
      <Field
        label="Founder Identity"
        value={form.founderIdentity ?? 'Founder of AqzoraX'}
        onChange={(v) => setForm({...form, founderIdentity: v})}
      />
      <Field
        label="Tagline / Headline"
        value={form.headline}
        onChange={(v) => setForm({...form, headline: v})}
      />
      <Field
        label="Brand / Ecosystem Tag"
        value={form.brandEcosystem}
        onChange={(v) => setForm({...form, brandEcosystem: v})}
      />
      <TextAreaField
        label="Introduction"
        value={form.intro}
        onChange={(v) => setForm({...form, intro: v})}
      />
      <div className="space-y-2 rounded-xl border border-slate-800 bg-[#070E20] p-3.5">
        <Field
          label="Hero Visual URL (or upload image below)"
          value={form.heroImage.startsWith('data:') ? 'Uploaded hero visual' : form.heroImage}
          onChange={(v) => setForm({...form, heroImage: v})}
          placeholder="https://..."
        />
        <div className="flex flex-wrap items-center gap-3">
          <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-700 bg-[#0D1833] px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-blue-400">
            <Upload className="h-3.5 w-3.5 text-blue-400" />
            Upload Hero Visual (PNG/JPG/WEBP)
            <input
              type="file"
              accept="image/png,image/jpeg,image/webp"
              className="hidden"
              onChange={(e) => {
                setUploadError(null);
                const file = e.target.files?.[0];
                if (file) {
                  readLocalFileSafely(
                    file,
                    ['image/png', 'image/jpeg', 'image/webp'],
                    (dataUrl) => setForm({...form, heroImage: dataUrl}),
                    setUploadError
                  );
                }
              }}
            />
          </label>
        </div>
        {uploadError && <p className="text-xs text-rose-400">{uploadError}</p>}
      </div>
      <FormActions onCancel={onCancel} />
    </form>
  );
}

function AboutEditorForm({
  initial,
  onSave,
  onCancel,
}: {
  initial: AboutData;
  onSave: (v: AboutData) => void;
  onCancel: () => void;
}) {
  const [headline, setHeadline] = useState(initial.headline);
  const [paraText, setParaText] = useState(initial.paragraphs.join('\n\n'));
  const [photoUrl, setPhotoUrl] = useState(initial.photoUrl || '');
  const [uploadError, setUploadError] = useState<string | null>(null);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const paragraphs = paraText
          .split(/\n{2,}/)
          .map((p) => p.trim())
          .filter(Boolean);
        onSave({
          ...initial,
          headline,
          photoUrl,
          paragraphs: paragraphs.length ? paragraphs : initial.paragraphs,
        });
      }}
      className="space-y-4"
    >
      <h2 className="font-display text-lg font-bold text-white">Edit About Me &amp; Portrait</h2>
      <Field label="Section Headline" value={headline} onChange={setHeadline} />
      <TextAreaField
        label="Bio Paragraphs (separate paragraphs with a blank line)"
        value={paraText}
        rows={5}
        onChange={setParaText}
      />

      {/* Optional Owner Professional Photo Upload */}
      <div className="space-y-2 rounded-xl border border-slate-800 bg-[#070E20] p-3.5">
        <Field
          label="Your Professional Photograph URL (optional — replaces default 3D illustration)"
          value={photoUrl.startsWith('data:') ? 'Uploaded portrait photograph' : photoUrl}
          onChange={setPhotoUrl}
          placeholder="https://..."
        />
        <div className="flex flex-wrap items-center gap-3">
          <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-700 bg-[#0D1833] px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-blue-400">
            <Upload className="h-3.5 w-3.5 text-blue-400" />
            Upload Portrait (PNG/JPG/WEBP)
            <input
              type="file"
              accept="image/png,image/jpeg,image/webp"
              className="hidden"
              onChange={(e) => {
                setUploadError(null);
                const file = e.target.files?.[0];
                if (file) {
                  readLocalFileSafely(
                    file,
                    ['image/png', 'image/jpeg', 'image/webp'],
                    (dataUrl) => setPhotoUrl(dataUrl),
                    setUploadError
                  );
                }
              }}
            />
          </label>
          {photoUrl && (
            <button
              type="button"
              onClick={() => setPhotoUrl('')}
              className="text-xs text-rose-400 hover:text-rose-300"
            >
              Revert to 3D illustration
            </button>
          )}
        </div>
        {uploadError && <p className="text-xs text-rose-400">{uploadError}</p>}
      </div>

      <FormActions onCancel={onCancel} />
    </form>
  );
}

function AchievementEditorForm({
  initial,
  onSave,
  onCancel,
}: {
  initial: AchievementItem | null;
  onSave: (v: AchievementItem) => void;
  onCancel: () => void;
}) {
  const [form, setForm] = useState<AchievementItem>(
    initial || {
      id: `ach_${Date.now()}`,
      title: '',
      category: 'Achievement',
      tier: 'standard',
      eventName: '',
      location: '',
      year: '',
      highlight: '',
      description: '',
      additionalExperience: '',
      photoUrl: '',
      illustrationUrl: '/src/assets/images/achievement_stage_network_1795841913167.jpg',
      certificateUrl: '',
    }
  );
  const [uploadError, setUploadError] = useState<string | null>(null);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSave(form);
      }}
      className="space-y-4"
    >
      <h2 className="font-display text-lg font-bold text-white">
        {initial ? 'Edit Achievement' : 'Add Achievement'}
      </h2>
      <Field
        label="Achievement Title"
        required
        value={form.title}
        onChange={(v) => setForm({...form, title: v})}
      />
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <Field
          label="Category"
          value={form.category}
          onChange={(v) => setForm({...form, category: v})}
        />
        <Field
          label="Year / Date"
          value={form.year}
          onChange={(v) => setForm({...form, year: v})}
          placeholder="e.g. Around 2025"
        />
        <div>
          <label className="block text-xs font-medium text-slate-300">Card Visual Theme</label>
          <select
            value={form.tier || 'standard'}
            onChange={(e) => setForm({...form, tier: e.target.value as AchievementTier})}
            className="mt-1 w-full rounded-lg border border-slate-700/80 bg-[#081024] px-3 py-2 text-sm text-slate-100 focus:border-blue-400 focus:outline-none"
          >
            <option value="first">First Place (Featured)</option>
            <option value="second">Second Place (Silver-Blue)</option>
            <option value="standard">Standard</option>
          </select>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Field
          label="Event / Institution Name"
          value={form.eventName}
          onChange={(v) => setForm({...form, eventName: v})}
          placeholder="Exact event or institution name"
        />
        <Field
          label="Location"
          value={form.location || ''}
          onChange={(v) => setForm({...form, location: v})}
          placeholder="City, State"
        />
      </div>
      <Field
        label="Key Highlight"
        value={form.highlight}
        onChange={(v) => setForm({...form, highlight: v})}
        placeholder="e.g. Second Place · Centurion University"
      />
      <TextAreaField
        label="Description"
        required
        value={form.description}
        onChange={(v) => setForm({...form, description: v})}
      />
      <Field
        label="Additional Experience (optional)"
        value={form.additionalExperience || ''}
        onChange={(v) => setForm({...form, additionalExperience: v})}
      />

      {/* Event Photograph URL or Local Upload */}
      <div className="space-y-2 rounded-xl border border-slate-800 bg-[#070E20] p-3.5">
        <Field
          label="Event Photograph URL (or upload below)"
          value={form.photoUrl.startsWith('data:') ? 'Uploaded local image' : form.photoUrl}
          onChange={(v) => setForm({...form, photoUrl: v})}
          placeholder="https://..."
        />
        <div className="flex flex-wrap items-center gap-3">
          <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-700 bg-[#0D1833] px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-blue-400">
            <Upload className="h-3.5 w-3.5 text-blue-400" />
            Upload Photo (PNG/JPG/WEBP)
            <input
              type="file"
              accept="image/png,image/jpeg,image/webp"
              className="hidden"
              onChange={(e) => {
                setUploadError(null);
                const file = e.target.files?.[0];
                if (file) {
                  readLocalFileSafely(
                    file,
                    ['image/png', 'image/jpeg', 'image/webp'],
                    (dataUrl) => setForm({...form, photoUrl: dataUrl}),
                    setUploadError
                  );
                }
              }}
            />
          </label>
          {form.photoUrl && (
            <button
              type="button"
              onClick={() => setForm({...form, photoUrl: ''})}
              className="text-xs text-rose-400 hover:text-rose-300"
            >
              Remove photo
            </button>
          )}
        </div>
      </div>

      {/* Certificate URL or Local Upload */}
      <div className="space-y-2 rounded-xl border border-slate-800 bg-[#070E20] p-3.5">
        <Field
          label="Certificate URL (or upload image/PDF below)"
          value={
            form.certificateUrl.startsWith('data:')
              ? 'Uploaded certificate file'
              : form.certificateUrl
          }
          onChange={(v) => setForm({...form, certificateUrl: v})}
          placeholder="https://..."
        />
        <div className="flex flex-wrap items-center gap-3">
          <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-700 bg-[#0D1833] px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-blue-400">
            <Upload className="h-3.5 w-3.5 text-violet-400" />
            Upload Certificate (Image/PDF)
            <input
              type="file"
              accept="image/png,image/jpeg,image/webp,application/pdf"
              className="hidden"
              onChange={(e) => {
                setUploadError(null);
                const file = e.target.files?.[0];
                if (file) {
                  readLocalFileSafely(
                    file,
                    ['image/png', 'image/jpeg', 'image/webp', 'application/pdf'],
                    (dataUrl) => setForm({...form, certificateUrl: dataUrl}),
                    setUploadError
                  );
                }
              }}
            />
          </label>
          {form.certificateUrl && (
            <button
              type="button"
              onClick={() => setForm({...form, certificateUrl: ''})}
              className="text-xs text-rose-400 hover:text-rose-300"
            >
              Remove certificate
            </button>
          )}
        </div>
      </div>

      {uploadError && <p className="text-xs text-rose-400">{uploadError}</p>}

      <FormActions onCancel={onCancel} />
    </form>
  );
}

function VisionEditorForm({
  initial,
  onSave,
  onCancel,
}: {
  initial: VisionData;
  onSave: (v: VisionData) => void;
  onCancel: () => void;
}) {
  const [headline, setHeadline] = useState(initial.headline);
  const [lead, setLead] = useState(initial.lead);
  const [ambitionStatement, setAmbitionStatement] = useState(initial.ambitionStatement);
  const [principlesText, setPrinciplesText] = useState(initial.principles.join('\n'));

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const principles = principlesText
          .split('\n')
          .map((p) => p.trim())
          .filter(Boolean);
        onSave({
          ...initial,
          headline,
          lead,
          ambitionStatement,
          principles: principles.length ? principles : initial.principles,
        });
      }}
      className="space-y-4"
    >
      <h2 className="font-display text-lg font-bold text-white">Edit Entrepreneurial Vision</h2>
      <Field label="Section Headline" value={headline} onChange={setHeadline} />
      <TextAreaField label="Lead Statement" value={lead} onChange={setLead} rows={3} />
      <TextAreaField
        label="Venture Ambition Statement"
        value={ambitionStatement}
        onChange={setAmbitionStatement}
        rows={3}
      />
      <TextAreaField
        label="Guiding Principles (one per line)"
        value={principlesText}
        onChange={setPrinciplesText}
        rows={4}
      />
      <FormActions onCancel={onCancel} />
    </form>
  );
}

function ContactEditorForm({
  initial,
  onSave,
  onCancel,
}: {
  initial: ContactData;
  onSave: (v: ContactData) => void;
  onCancel: () => void;
}) {
  const [form, setForm] = useState<ContactData>(initial);
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSave(form);
      }}
      className="space-y-4"
    >
      <h2 className="font-display text-lg font-bold text-white">Edit Contact &amp; Social Links</h2>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Field label="Email Address" value={form.email} onChange={(v) => setForm({...form, email: v})} />
        <Field
          label="Phone Number"
          value={form.phone}
          onChange={(v) => setForm({...form, phone: v})}
          placeholder="+91 7386954519"
        />
      </div>
      <Field
        label="WhatsApp Number or wa.me Link"
        value={form.whatsapp}
        onChange={(v) => setForm({...form, whatsapp: v})}
        placeholder="https://wa.me/917386954519"
      />
      <Field
        label="LinkedIn URL"
        value={form.linkedin}
        onChange={(v) => setForm({...form, linkedin: v})}
        placeholder="https://www.linkedin.com/in/..."
      />
      <Field
        label="GitHub Profile URL"
        value={form.github}
        onChange={(v) => setForm({...form, github: v})}
        placeholder="https://github.com/username"
      />
      <Field label="Location" value={form.location} onChange={(v) => setForm({...form, location: v})} />
      <Field
        label="Availability Note"
        value={form.availabilityNote}
        onChange={(v) => setForm({...form, availabilityNote: v})}
      />
      <FormActions onCancel={onCancel} />
    </form>
  );
}

function ProjectEditorForm({
  initial,
  onSave,
  onCancel,
}: {
  initial: ProjectItem | null;
  onSave: (v: ProjectItem) => void;
  onCancel: () => void;
}) {
  const [form, setForm] = useState<ProjectItem>(
    initial || {
      id: `proj_${Date.now()}`,
      title: '',
      category: 'Artificial Intelligence',
      domains: ['AI'],
      stage: 'Developing',
      eventOrSubmission: '',
      summary: '',
      details: '',
      technologies: [],
      imageUrl: '/src/assets/images/project_dev_workspace_1795840147439.jpg',
      githubUrl: '',
      demoUrl: '',
      docsUrl: '',
    }
  );
  const [techInput, setTechInput] = useState(form.technologies.join(', '));
  const [uploadError, setUploadError] = useState<string | null>(null);

  const toggleDomain = (domain: ProjectDomain) => {
    setForm((prev) => {
      const has = prev.domains.includes(domain);
      return {
        ...prev,
        domains: has ? prev.domains.filter((d) => d !== domain) : [...prev.domains, domain],
      };
    });
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const technologies = techInput
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean);
        onSave({...form, technologies});
      }}
      className="space-y-4"
    >
      <h2 className="font-display text-lg font-bold text-white">
        {initial ? 'Edit Project' : 'Add Project'}
      </h2>
      <Field
        label="Project Title"
        required
        value={form.title}
        onChange={(v) => setForm({...form, title: v})}
      />
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Field
          label="Category Label"
          value={form.category}
          onChange={(v) => setForm({...form, category: v})}
        />
        <div>
          <label className="block text-xs font-medium text-slate-300">Development Status</label>
          <select
            value={form.stage}
            onChange={(e) => setForm({...form, stage: e.target.value as ProjectStage})}
            className="mt-1 w-full rounded-lg border border-slate-700/80 bg-[#081024] px-3 py-2 text-sm text-slate-100 focus:border-blue-400 focus:outline-none"
          >
            <option value="Submitted Project">Submitted Project</option>
            <option value="Completed">Completed</option>
            <option value="Developing">Developing</option>
          </select>
        </div>
      </div>

      <Field
        label="Event / Submission Context (optional)"
        value={form.eventOrSubmission || ''}
        onChange={(v) => setForm({...form, eventOrSubmission: v})}
        placeholder="e.g. DevSummit 2026 or Seva Innovation"
      />

      <div>
        <span className="block text-xs font-medium text-slate-300">Filter Domains</span>
        <div className="mt-2 flex flex-wrap gap-2">
          {ALL_DOMAINS.map((domain) => {
            const active = form.domains.includes(domain);
            return (
              <button
                key={domain}
                type="button"
                onClick={() => toggleDomain(domain)}
                className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors ${
                  active
                    ? 'border-blue-400 bg-blue-600/30 text-white'
                    : 'border-slate-700 bg-[#070E20] text-slate-400 hover:text-slate-200'
                }`}
              >
                {domain}
              </button>
            );
          })}
        </div>
      </div>

      <TextAreaField
        label="Short Summary"
        required
        value={form.summary}
        onChange={(v) => setForm({...form, summary: v})}
      />
      <TextAreaField
        label="Architecture / Full Details"
        value={form.details}
        onChange={(v) => setForm({...form, details: v})}
      />
      <Field
        label="Technologies (comma-separated, leave blank if unverified)"
        value={techInput}
        onChange={setTechInput}
      />

      {/* Project Screenshot Upload or URL */}
      <div className="space-y-2.5 rounded-xl border border-slate-800 bg-[#070E20] p-3.5">
        <Field
          label="Project Screenshot / Visual URL (or upload screenshot below)"
          value={form.imageUrl.startsWith('data:') ? 'Uploaded project screenshot' : form.imageUrl}
          onChange={(v) => setForm({...form, imageUrl: v})}
          placeholder="https://..."
        />
        {form.imageUrl && (
          <div className="overflow-hidden rounded-lg border border-slate-800 bg-[#050A18]">
            <img
              src={form.imageUrl}
              alt="Project screenshot preview"
              className="h-32 w-full object-cover"
            />
          </div>
        )}
        <div className="flex flex-wrap items-center gap-3">
          <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-700 bg-[#0D1833] px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-blue-400">
            <Upload className="h-3.5 w-3.5 text-blue-400" />
            Upload Screenshot (PNG/JPG/WEBP)
            <input
              type="file"
              accept="image/png,image/jpeg,image/webp"
              className="hidden"
              onChange={(e) => {
                setUploadError(null);
                const file = e.target.files?.[0];
                if (file) {
                  readLocalFileSafely(
                    file,
                    ['image/png', 'image/jpeg', 'image/webp'],
                    (dataUrl) => setForm({...form, imageUrl: dataUrl}),
                    setUploadError
                  );
                }
              }}
            />
          </label>
          {form.imageUrl && (
            <button
              type="button"
              onClick={() =>
                setForm({
                  ...form,
                  imageUrl: '/src/assets/images/project_dev_workspace_1795840147439.jpg',
                })
              }
              className="text-xs text-slate-400 hover:text-slate-200"
            >
              Reset default visual
            </button>
          )}
        </div>
        {uploadError && <p className="text-xs text-rose-400">{uploadError}</p>}
      </div>

      <Field
        label="Live Demo URL (https://...)"
        value={form.demoUrl}
        onChange={(v) => setForm({...form, demoUrl: v})}
        placeholder="https://..."
      />
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Field
          label="GitHub Repository URL"
          value={form.githubUrl}
          onChange={(v) => setForm({...form, githubUrl: v})}
          placeholder="https://github.com/..."
        />
        <Field
          label="Documentation URL"
          value={form.docsUrl || ''}
          onChange={(v) => setForm({...form, docsUrl: v})}
          placeholder="https://..."
        />
      </div>
      <FormActions onCancel={onCancel} />
    </form>
  );
}

function ConceptEditorForm({
  initial,
  onSave,
  onCancel,
}: {
  initial: FutureConceptItem | null;
  onSave: (v: FutureConceptItem) => void;
  onCancel: () => void;
}) {
  const [form, setForm] = useState<FutureConceptItem>(
    initial || {
      id: `concept_${Date.now()}`,
      title: '',
      category: 'Social Impact & Future Concept',
      imageUrl: '/src/assets/images/project_aqzorax_one_1795840146359.jpg',
      problem: '',
      proposedSolution: '',
      futureVision: '',
    }
  );
  const [uploadError, setUploadError] = useState<string | null>(null);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSave(form);
      }}
      className="space-y-4"
    >
      <h2 className="font-display text-lg font-bold text-white">
        {initial ? 'Edit Future Innovation Concept' : 'Add Future Innovation Concept'}
      </h2>
      <Field
        label="Concept Title"
        required
        value={form.title}
        onChange={(v) => setForm({...form, title: v})}
      />
      <Field
        label="Category"
        required
        value={form.category}
        onChange={(v) => setForm({...form, category: v})}
      />
      <div className="space-y-2 rounded-xl border border-slate-800 bg-[#070E20] p-3.5">
        <Field
          label="Concept Visual URL (or upload image below)"
          value={form.imageUrl.startsWith('data:') ? 'Uploaded concept visual' : form.imageUrl}
          onChange={(v) => setForm({...form, imageUrl: v})}
        />
        <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-700 bg-[#0D1833] px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-blue-400">
          <Upload className="h-3.5 w-3.5 text-blue-400" />
          Upload Visual (PNG/JPG/WEBP)
          <input
            type="file"
            accept="image/png,image/jpeg,image/webp"
            className="hidden"
            onChange={(e) => {
              setUploadError(null);
              const file = e.target.files?.[0];
              if (file) {
                readLocalFileSafely(
                  file,
                  ['image/png', 'image/jpeg', 'image/webp'],
                  (dataUrl) => setForm({...form, imageUrl: dataUrl}),
                  setUploadError
                );
              }
            }}
          />
        </label>
        {uploadError && <p className="text-xs text-rose-400">{uploadError}</p>}
      </div>
      <TextAreaField
        label="Problem Statement"
        required
        value={form.problem}
        onChange={(v) => setForm({...form, problem: v})}
      />
      <TextAreaField
        label="Proposed Solution"
        required
        value={form.proposedSolution}
        onChange={(v) => setForm({...form, proposedSolution: v})}
      />
      <TextAreaField
        label="Future Vision"
        required
        value={form.futureVision}
        onChange={(v) => setForm({...form, futureVision: v})}
      />
      <FormActions onCancel={onCancel} />
    </form>
  );
}

function ExperienceEditorForm({
  initial,
  onSave,
  onCancel,
}: {
  initial: ExperienceItem | null;
  onSave: (v: ExperienceItem) => void;
  onCancel: () => void;
}) {
  const [form, setForm] = useState<ExperienceItem>(
    initial || {
      id: `exp_${Date.now()}`,
      title: '',
      organization: '',
      timeframe: '',
      category: 'Initiative',
      description: '',
    }
  );
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSave(form);
      }}
      className="space-y-4"
    >
      <h2 className="font-display text-lg font-bold text-white">
        {initial ? 'Edit Timeline Entry' : 'Add Timeline Entry'}
      </h2>
      <Field
        label="Title"
        required
        value={form.title}
        onChange={(v) => setForm({...form, title: v})}
      />
      <Field
        label="Organization / Program"
        required
        value={form.organization}
        onChange={(v) => setForm({...form, organization: v})}
      />
      <Field
        label="Category"
        value={form.category}
        onChange={(v) => setForm({...form, category: v})}
      />
      <Field
        label="Timeframe / Dates"
        value={form.timeframe}
        onChange={(v) => setForm({...form, timeframe: v})}
        placeholder="e.g. 2025 – Present"
      />
      <TextAreaField
        label="Description"
        required
        value={form.description}
        onChange={(v) => setForm({...form, description: v})}
      />
      <FormActions onCancel={onCancel} />
    </form>
  );
}

function EducationEditorForm({
  initial,
  onSave,
  onCancel,
}: {
  initial: EducationItem | null;
  onSave: (v: EducationItem) => void;
  onCancel: () => void;
}) {
  const [form, setForm] = useState<EducationItem>(
    initial || {
      id: `edu_${Date.now()}`,
      degree: '',
      institution: '',
      board: 'CBSE',
      score: '',
      status: 'Completed',
      location: 'India',
      timeframe: '',
      highlights: '',
      marksheetUrl: '',
      certificateUrl: '',
    }
  );
  const [uploadError, setUploadError] = useState<string | null>(null);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSave(form);
      }}
      className="space-y-4"
    >
      <h2 className="font-display text-lg font-bold text-white">
        {initial ? 'Edit Academic Record' : 'Add Academic Record'}
      </h2>
      <Field
        label="Degree / Class Level"
        required
        value={form.degree}
        onChange={(v) => setForm({...form, degree: v})}
      />
      <Field
        label="School / University Name"
        required
        value={form.institution}
        onChange={(v) => setForm({...form, institution: v})}
      />
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <Field
          label="Board / Program"
          value={form.board || ''}
          onChange={(v) => setForm({...form, board: v})}
          placeholder="e.g. CBSE"
        />
        <Field
          label="Percentage / Score"
          value={form.score || ''}
          onChange={(v) => setForm({...form, score: v})}
          placeholder="e.g. 76%"
        />
        <Field
          label="Status"
          value={form.status || ''}
          onChange={(v) => setForm({...form, status: v})}
          placeholder="Completed / Current"
        />
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Field
          label="Location"
          value={form.location}
          onChange={(v) => setForm({...form, location: v})}
        />
        <Field
          label="Passing Year / Batch"
          value={form.timeframe}
          onChange={(v) => setForm({...form, timeframe: v})}
          placeholder="e.g. 2022"
        />
      </div>
      <TextAreaField
        label="Highlights & Coursework"
        value={form.highlights}
        onChange={(v) => setForm({...form, highlights: v})}
      />

      {/* Marksheet Upload / Link */}
      <div className="space-y-2 rounded-xl border border-slate-800 bg-[#070E20] p-3.5">
        <Field
          label="Marksheet URL (or upload image/PDF below)"
          value={
            (form.marksheetUrl || '').startsWith('data:')
              ? 'Uploaded marksheet file'
              : form.marksheetUrl || ''
          }
          onChange={(v) => setForm({...form, marksheetUrl: v})}
          placeholder="https://..."
        />
        <div className="flex flex-wrap items-center gap-3">
          <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-700 bg-[#0D1833] px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-blue-400">
            <Upload className="h-3.5 w-3.5 text-blue-400" />
            Upload Marksheet (Image/PDF)
            <input
              type="file"
              accept="image/png,image/jpeg,image/webp,application/pdf"
              className="hidden"
              onChange={(e) => {
                setUploadError(null);
                const file = e.target.files?.[0];
                if (file) {
                  readLocalFileSafely(
                    file,
                    ['image/png', 'image/jpeg', 'image/webp', 'application/pdf'],
                    (dataUrl) => setForm({...form, marksheetUrl: dataUrl}),
                    setUploadError
                  );
                }
              }}
            />
          </label>
          {form.marksheetUrl && (
            <button
              type="button"
              onClick={() => setForm({...form, marksheetUrl: ''})}
              className="text-xs text-rose-400 hover:text-rose-300"
            >
              Remove marksheet
            </button>
          )}
        </div>
      </div>

      {/* Academic Certificate Upload / Link */}
      <div className="space-y-2 rounded-xl border border-slate-800 bg-[#070E20] p-3.5">
        <Field
          label="Academic Certificate URL (or upload image/PDF below)"
          value={
            (form.certificateUrl || '').startsWith('data:')
              ? 'Uploaded certificate file'
              : form.certificateUrl || ''
          }
          onChange={(v) => setForm({...form, certificateUrl: v})}
          placeholder="https://..."
        />
        <div className="flex flex-wrap items-center gap-3">
          <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-700 bg-[#0D1833] px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-blue-400">
            <Upload className="h-3.5 w-3.5 text-violet-400" />
            Upload Certificate (Image/PDF)
            <input
              type="file"
              accept="image/png,image/jpeg,image/webp,application/pdf"
              className="hidden"
              onChange={(e) => {
                setUploadError(null);
                const file = e.target.files?.[0];
                if (file) {
                  readLocalFileSafely(
                    file,
                    ['image/png', 'image/jpeg', 'image/webp', 'application/pdf'],
                    (dataUrl) => setForm({...form, certificateUrl: dataUrl}),
                    setUploadError
                  );
                }
              }}
            />
          </label>
          {form.certificateUrl && (
            <button
              type="button"
              onClick={() => setForm({...form, certificateUrl: ''})}
              className="text-xs text-rose-400 hover:text-rose-300"
            >
              Remove certificate
            </button>
          )}
        </div>
      </div>

      {uploadError && <p className="text-xs text-rose-400">{uploadError}</p>}

      <FormActions onCancel={onCancel} />
    </form>
  );
}

function CertificationEditorForm({
  initial,
  onSave,
  onCancel,
}: {
  initial: CertificationItem | null;
  onSave: (v: CertificationItem) => void;
  onCancel: () => void;
}) {
  const [form, setForm] = useState<CertificationItem>(
    initial || {
      id: `cert_${Date.now()}`,
      title: '',
      issuer: '',
      category: 'Technical Certifications',
      timeframe: '',
      status: 'Verified credential',
      credentialUrl: '',
      imageUrl: '',
    }
  );
  const [uploadError, setUploadError] = useState<string | null>(null);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSave(form);
      }}
      className="space-y-4"
    >
      <h2 className="font-display text-lg font-bold text-white">
        {initial ? 'Edit Certificate' : 'Add Certificate'}
      </h2>
      <Field
        label="Certificate Title"
        required
        value={form.title}
        onChange={(v) => setForm({...form, title: v})}
      />
      <Field
        label="Issuing Organization"
        required
        value={form.issuer}
        onChange={(v) => setForm({...form, issuer: v})}
      />
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-medium text-slate-300">Gallery Category</label>
          <select
            value={form.category}
            onChange={(e) =>
              setForm({...form, category: e.target.value as CertificateCategory})
            }
            className="mt-1 w-full rounded-lg border border-slate-700/80 bg-[#081024] px-3 py-2 text-sm text-slate-100 focus:border-blue-400 focus:outline-none"
          >
            {CERT_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
        <Field
          label="Date / Period"
          value={form.timeframe}
          onChange={(v) => setForm({...form, timeframe: v})}
          placeholder="e.g. Month Year"
        />
      </div>
      <Field
        label="Status Note"
        value={form.status}
        onChange={(v) => setForm({...form, status: v})}
      />
      <Field
        label="Verification URL (https://...)"
        value={form.credentialUrl}
        onChange={(v) => setForm({...form, credentialUrl: v})}
        placeholder="https://www.cloudskillsboost.google/..."
      />

      {/* Certificate Image URL or Local Upload */}
      <div className="space-y-2 rounded-xl border border-slate-800 bg-[#070E20] p-3.5">
        <Field
          label="Certificate Image URL (or upload image below)"
          value={
            (form.imageUrl || '').startsWith('data:')
              ? 'Uploaded certificate image'
              : form.imageUrl || ''
          }
          onChange={(v) => setForm({...form, imageUrl: v})}
          placeholder="https://..."
        />
        <div className="flex flex-wrap items-center gap-3">
          <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-700 bg-[#0D1833] px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-blue-400">
            <Upload className="h-3.5 w-3.5 text-blue-400" />
            Upload Certificate Image (PNG/JPG/WEBP)
            <input
              type="file"
              accept="image/png,image/jpeg,image/webp"
              className="hidden"
              onChange={(e) => {
                setUploadError(null);
                const file = e.target.files?.[0];
                if (file) {
                  readLocalFileSafely(
                    file,
                    ['image/png', 'image/jpeg', 'image/webp'],
                    (dataUrl) => setForm({...form, imageUrl: dataUrl}),
                    setUploadError
                  );
                }
              }}
            />
          </label>
          {form.imageUrl && (
            <button
              type="button"
              onClick={() => setForm({...form, imageUrl: ''})}
              className="text-xs text-rose-400 hover:text-rose-300"
            >
              Remove image
            </button>
          )}
        </div>
      </div>

      {uploadError && <p className="text-xs text-rose-400">{uploadError}</p>}

      <FormActions onCancel={onCancel} />
    </form>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  required,
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="block text-xs font-medium text-slate-300">{label}</label>
      <input
        type="text"
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="mt-1 w-full rounded-lg border border-slate-700/80 bg-[#081024] px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-blue-400 focus:outline-none"
      />
    </div>
  );
}

function TextAreaField({
  label,
  value,
  onChange,
  rows = 3,
  required,
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
  rows?: number;
  required?: boolean;
}) {
  return (
    <div>
      <label className="block text-xs font-medium text-slate-300">{label}</label>
      <textarea
        rows={rows}
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full rounded-lg border border-slate-700/80 bg-[#081024] px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-blue-400 focus:outline-none"
      />
    </div>
  );
}

function FormActions({onCancel}: {onCancel: () => void}) {
  return (
    <div className="flex items-center justify-end gap-2.5 border-t border-slate-800 pt-4">
      <button
        type="button"
        onClick={onCancel}
        className="rounded-lg px-4 py-2 text-xs font-medium text-slate-400 hover:text-slate-200"
      >
        Cancel
      </button>
      <button
        type="submit"
        className="rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-500"
      >
        Save Changes
      </button>
    </div>
  );
}
