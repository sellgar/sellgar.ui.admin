export interface CategoryImageInput {
  source?: 's3' | 'external';
  path?: string;
  fileName?: string;

  imageUuid?: string;
  file?: File;
  sortOrder?: number;
}
