import { authService } from "@/services/authService";
import { create } from "zustand";

export type User = {
  id: string;
  email: string;
  name?: string;
  role?: string;
};

type AuthPayload = {
  email: string;
  password: string;
  name?: string;
};

type AuthState = {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  error: string | null;
  login: (payload: Pick<AuthPayload, "email" | "password">) => Promise<boolean>;
  register: (payload: Required<AuthPayload>) => Promise<boolean>;
  logout: () => Promise<void>;
  clearError: () => void;
};

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  token: null,
  isLoading: false,
  error: null,

  clearError: () => set({ error: null }),

  login: async ({ email, password }) => {
    set({ isLoading: true, error: null });
    try {
      const data = await authService.login({
        payload: { email, password },
      });

      // ถ้ามี helper ใน jsonstorage สามารถเรียกบันทึก token/user ต่อตรงนี้ได้
      set({
        user: data.user ?? null,
        token: data.token ?? null,
        isLoading: false,
        error: null,
      });
      return true;
    } catch {
      set({ isLoading: false, error: "เชื่อมต่อเซิร์ฟเวอร์ไม่ได้" });
      return false;
    }
  },

  register: async ({ name, email, password }) => {
    set({ isLoading: true, error: null });
    try {
      const res = await authService.register({ userData: { name, email, password } });

      set({ isLoading: false})

      return true;
    } catch {
      set({ isLoading: false, error: "เชื่อมต่อเซิร์ฟเวอร์ไม่ได้" });
      return false;
    }
  },

  logout: async () => {
    const currentToken = get().token;
    set({ isLoading: true });
    try {
      if (currentToken) {
        await authService.logout();
      }
    } finally {
      // ล้างค่าใน jsonstorage / secure store ด้วยหากมีการบันทึกไว้
      set({
        user: null,
        token: null,
        isLoading: false,
        error: null,
      });
    }
  },
}));
