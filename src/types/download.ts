export type DownloadGroup = 'mobile' | 'desktop';

export type DownloadPlatformId =
  | 'android'
  | 'iphone'
  | 'ipad'
  | 'windows'
  | 'macos'
  | 'linux';

export type DownloadStatus = 'available' | 'coming_soon' | 'not_announced';

export interface SystemRequirementItem {
  label: string;
  value: string;
}

export interface PlatformDownloadEntry {
  id: DownloadPlatformId;
  group: DownloadGroup;
  name: string;
  headline: string;
  summary: string;
  status: DownloadStatus;
  statusLabel: string;
  statusDetail: string;
  /** References a verified ReleaseRecord id in `src/data/releases.ts` when downloadable. */
  releaseId: string | null;
  systemRequirements: SystemRequirementItem[] | null;
  requirementsNote: string;
  badgeText: string;
}
