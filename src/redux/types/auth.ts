export interface LoginRequest {
  phone: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  id: string;
  user: {
    phone: string;
    name: string;
    email: string;
    role: string;
  }
}

export interface ProfileResponse {
  id: string;
  phone: string;
  name: string;
  email: string;
  role: string;
  rotationTimes: number;
}
