export interface RegisterDto {
  fullName: string;
  birthDate: string;
  email: string;
  password: string;
}

export interface LoginDto {
  email: string;
  password: string;
}
