export type PlatformId = 'android' | 'windows';

export type ReleaseStatus = 'available' | 'coming_soon' | 'deprecated';

export interface InstallStep {
  order: number;
  title: string;
  description: string;
  warning?: string;
  iconKey?: string;
}

export interface UpdateGuide {
  title: string;
  summary: string;
  steps: InstallStep[];
  dataPreservationNote: string;
}

export interface ReleaseRecord {
  id: string;
  platform: PlatformId;
  label: string;
  shortDescription: string;
  status: ReleaseStatus;
  version: string | null;
  versionCode: number | null;
  fileName: string | null;
  downloadUrl: string | null;
  sourceUrl: string | null;
  checksumSourceUrl: string | null;
  fileSizeBytes: number | null;
  fileSizeLabel: string | null;
  contentType: string | null;
  releaseDate: string | null;
  minOsVersion: string | null;
  sha256: string | null;
  sha256Verified: boolean;
  signed: boolean | null;
  releaseNotes: string[];
  installSteps: InstallStep[];
  updateGuide: UpdateGuide | null;
  metadataVerified: boolean;
  availabilityNote?: string;
}
