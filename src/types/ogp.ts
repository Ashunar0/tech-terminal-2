export interface OgpData {
  title: string;
  description: string;
  image: string;
  siteName: string;
  favicon: string;
}

export interface OgpResponse {
  success: boolean;
  data?: OgpData;
  error?: string;
}
