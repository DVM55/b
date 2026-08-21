export interface IdentificationRequest {
  bankTransactionId: number;
  bankAppId: string;
  extendedInfo: number;
  transactionCode: string;
}

export interface IdentificationResponse {
  type: number;
  quality: number;
  image: string | null;

  verifyResponse: VerifyResponse;

  icaoResponse: IcaoResponse | null;

  docNumber: string;
}

export interface VerifyResponse {
  success: boolean;
  code: string;
  message: string;
  data: string | null;
}

export interface IcaoResponse {
  success: boolean;
  code: string;
  message: string;
  data: IcaoData | null;
}

export interface IcaoData {
  docNumber: string;
  name: string;
  dateOfBirth: string;
  validTo: string;
  dateOfIssuance: string;
  gender: string;

  faceImage: string | null;
  fingerImage: string | null;

  rarCheckDsResponse: RarCheckDsResponse | null;
  dg13: Dg13 | null;
  validationResult: ValidationResult | null;
}

export interface RarCheckDsResponse {
  responds: RarCheckDsResponds;
  signature: string;
}

export interface RarCheckDsResponds {
  responseId: string;
  exitcode: number;
  result: boolean;
  message: string;
  time: number;
}

export interface Dg13 {
  idCardNo: string;
  name: string;
  dateOfBirth: string;
  gender: string;
  nationality: string;
  ethnic: string;
  religion: string;
  placeOfOrigin: string;
  residenceAddress: string;
  personalSpecificIdentification: string;
  dateOfIssuance: string;
  dateOfExpiry: string;
  motherName: string;
  fatherName: string;
  spouseName: string;
  oldIdCardNumber: string;
  chipId: string | null;
}

export interface ValidationResult {
  aa: boolean;
  pa: boolean;
  ca: boolean;
}

export interface SendIdentificationRequest {
  id: string;
  deviceId: string;
  nfcImg: string;
  policyAgreement: string;
  extraInfo?: string;
  type?: string;

  number: string;
  name: string;
  dob: string;
  sex: 'M' | 'F';
  nationality: string;
  doe: string;

  por?: string;
  poo: string;

  religion?: string;
  nation?: string;
  registerDate?: string;
  symbol?: string;

  father?: string;
  mother?: string;
  couple?: string;
  identity?: string;
}

export interface SendIdentificationResponse {
  id: string;
}