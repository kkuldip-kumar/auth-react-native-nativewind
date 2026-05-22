// lib/api/auth.ts
import AsyncStorage from "@react-native-async-storage/async-storage";
import { apiClient } from "./client";
import type { LoginFormValues, SignupFormValues } from "../../schemas/authSchemas";

export interface AuthResponse {
  token: string;
  user: {
    id: number;
    name: string;
    email: string;
  };
}

/**
 * Login — hits POST /users/login (mocked with JSONPlaceholder for demo).
 * Replace with your actual endpoint.
 */
export async function loginApi(data: LoginFormValues): Promise<AuthResponse> {
  // DEMO: JSONPlaceholder doesn't have auth, so we simulate a response.
  // Replace this block with: const res = await apiClient.post<AuthResponse>("/auth/login", data);
  await new Promise((r) => setTimeout(r, 1200)); // simulate network delay
  if (data.email === "fail@test.com") {
    throw { response: { status: 401, data: { message: "Invalid credentials" } } };
  }
  const mockResponse: AuthResponse = {
    token: "mock_jwt_token_" + Date.now(),
    user: { id: 1, name: "Kuldeep", email: data.email },
  };
  await AsyncStorage.setItem("auth_token", mockResponse.token);
  await AsyncStorage.setItem("auth_user", JSON.stringify(mockResponse.user));
  return mockResponse;
}

/**
 * Sign Up — hits POST /users (mocked for demo).
 */
export async function signupApi(
  data: Omit<SignupFormValues, "confirmPassword">
): Promise<AuthResponse> {
  await new Promise((r) => setTimeout(r, 1400));
  const mockResponse: AuthResponse = {
    token: "mock_jwt_token_" + Date.now(),
    user: { id: 99, name: data.name, email: data.email },
  };
  await AsyncStorage.setItem("auth_token", mockResponse.token);
  await AsyncStorage.setItem("auth_user", JSON.stringify(mockResponse.user));
  return mockResponse;
}

/** Fetch current user profile — demonstrates React Query caching */
export async function fetchProfile() {
  const cached = await AsyncStorage.getItem("auth_user");
  if (cached) return JSON.parse(cached);
  const res = await apiClient.get("/users/1");
  return res.data;
}

export async function logoutApi() {
  await AsyncStorage.multiRemove(["auth_token", "auth_user"]);
}