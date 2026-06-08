export interface AuthUser {
  _id: string;

  name: string;

  email: string;

  role: string;

}

export interface AuthResponse {
  token: string;

  user: AuthUser;
}