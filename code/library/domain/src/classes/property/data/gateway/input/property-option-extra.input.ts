export interface PropertyOptionExtraInput {
  imageSource?: 's3' | 'external';

  type: 'TEXT' | 'COLOR' | 'IMAGE';
  sortOrder?: number;
  textDisplay?: 'TEXT' | 'ICON';
  valueText?: string;
  valueColor?: string;
  imagePath?: string;
}
