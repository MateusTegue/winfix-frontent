export type AuthUser = {
  id: string;
  email: string;
  username: string;
  firstName: string;
  firstMiddleName?: string;
  imageUrl?: string | null;
  codePhone?: string;
  phone?: string;
  status: string;
  role?: {
    id: string;
    name: string;
  };
};

export type LoginResponse = {
  data?: {
    token?: string;
    user?: AuthUser;
  };
  success?: boolean;
  message?: string;
  errors?: unknown[];
};
