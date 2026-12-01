export interface ReUploadResponse {
  asset_id: number
  version_id: number
  errors: null
}

export interface UploadPart {
  part_number: number
  url: string
  byte_range_start: number
  byte_range_end: number
}

export interface BeginUploadResponse {
  parts: UploadPart[]
}

export interface UploadedPart {
  part_number: number
  etag: string
}

export interface Asset {
  id: number
  name: string
}

export interface SearchResponse {
  items: Asset[]
}

export interface SSOResponseBody {
  url: string
}

export enum Urls {
  API = 'https://portal-api.cfx.re/v1/',
  SSO = 'auth/discourse?return=',
  REUPLOAD = 'assets/{id}/re-upload',
  // Envoi en parts (depuis le 01/12/2026, comme portal.cfx.re) : `upload` rend des URLs signées,
  // chaque part y est envoyée en PUT, `upload/finalize` reçoit les ETag. Les anciennes routes
  // upload-chunk / complete-upload répondent 404.
  BEGIN_UPLOAD = 'assets/{id}/versions/{versionId}/upload',
  FINALIZE_UPLOAD = 'assets/{id}/versions/{versionId}/upload/finalize',
  ASSET_DETAIL = 'assets/{id}',
  DELETE_VERSION = 'assets/{id}/versions/{versionId}'
}
