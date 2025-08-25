export interface AuthenticatedRequest {
  id: number;
  name: string;
  email: string;
  password: string;
  createdAt: string;
  updatedAt: string;
  iat: number;
  exp: number;
  token: string;
}
