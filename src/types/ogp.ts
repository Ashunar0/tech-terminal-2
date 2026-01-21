export interface OgpData {
  title: string;
  description: string | null;
  image: string | null;
}

export interface OgpResponse {
  success: boolean;
  data?: OgpData;
  error?: string;
}
