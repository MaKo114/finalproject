const API_URL = process.env.EXPO_PUBLIC_API_URL ?? "http://localhost:8080";

type LoginInput = {
  payload: {
    email: string;
    password: string;
  };
};

export type LoginResponse = {
  token?: string;
  user?: {
    id: string;
    email: string;
    name?: string;
    role?: string;
  };
  message?: string;
};

type UserData = {
  userData: {
    name: string;
    email: string;
    password: string;
  };
};

export type RegisterResponse = {
  message: string;
};

export const authService = {
  login: async ({ payload }: LoginInput): Promise<LoginResponse> => {
    const res = await fetch(`${API_URL}/auth/login`, {
      headers: {
        "Content-Type": "application/json",
      },
      method: "POST",
      body: JSON.stringify({
        email: payload.email,
        password: payload.password,
      }),
    });

    const data: LoginResponse = await res.json().catch(() => ({}));

    if (!res.ok) {
      throw new Error(data.message || `เข้าสู่ระบบไม่สำเร็จ (${res.status})`);
    }

    return data;
  },
  logout: () => console.log("logout"),
  register: async ({ userData }: UserData): Promise<RegisterResponse> => {
    const res = await fetch(`${API_URL}/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: userData.name,
        email: userData.email,
        password: userData.password,
      }),
    });

    const data: RegisterResponse = await res.json().catch(() => ({}));

    if (!res.ok) {
      throw new Error(data.message || `สมัครสมาชิกไม่สำเร็จ (${res.status})`);
    }

    return data;
  }, // register
};
