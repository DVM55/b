export interface DeviceData {
  reader: string;
  camera: string;
  scanner: string;
}

export interface DeviceResponse {
  success: boolean;
  code: string;
  message: string;
  data: DeviceData | null;
}