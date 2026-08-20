export interface CheckCardPresentRequest {
  reader?: string;
}

export interface CheckCardPresentResponse {
  success: boolean;
  code: string;
  message: string;
  data: null;
}