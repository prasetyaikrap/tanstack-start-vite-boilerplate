import { MOCK_USER } from "@/configs/mock-user";
import type { UserInfo } from "@/types";
import type {
	AuthActionResponse,
	AuthProviderReturnType,
	CheckResponse,
} from "./type";

type BaseParams = {
	resource?: string;
};

type LoginParams = {
	email: string;
	password: string;
	redirectTo?: string;
} & BaseParams;

type RegisterParams = {
	email: string;
	name: string;
	password: string;
	confirmPassword: string;
	redirectTo?: string;
} & BaseParams;

type CheckParams = {} & BaseParams;

type ForgotPasswordParams = {
	email: string;
	redirectTo?: string;
} & BaseParams;

type UpdatePasswordParams = {
	password: string;
	confirmPassword: string;
	token?: string;
	redirectTo?: string;
} & BaseParams;

// AuthProvider is a blueprint without any API: every method has its final
// signature and return shape but returns mock results. Replace each method
// body with the project's API calls; the shapes are what the routes and hooks
// rely on.
export class AuthProvider implements AuthProviderReturnType {
	constructor() {
		this.login = this.login.bind(this);
		this.register = this.register.bind(this);
		this.check = this.check.bind(this);
		this.logout = this.logout.bind(this);
		this.getIdentity = this.getIdentity.bind(this);
		this.forgotPassword = this.forgotPassword.bind(this);
		this.updatePassword = this.updatePassword.bind(this);
	}

	// Plug in: call the login API, then store the tokens (e.g. `setCookies` with
	// COOKIES.accessToken and COOKIES.refreshToken)
	async login({ redirectTo }: LoginParams): Promise<AuthActionResponse> {
		try {
			return {
				success: true,
				redirectTo,
			};
		} catch (error) {
			return {
				success: false,
				redirectTo: "/login",
				error: {
					type: "provider_auth_login",
					message: (error as Error)?.message || "Something Went Wrong",
				},
			};
		}
	}

	// Plug in: call the register API, then store the tokens
	async register({ redirectTo }: RegisterParams): Promise<AuthActionResponse> {
		try {
			return {
				success: true,
				redirectTo,
			};
		} catch (error) {
			return {
				success: false,
				error: {
					type: "provider_auth_register",
					message: (error as Error)?.message || "Registration Failed",
				},
			};
		}
	}

	// Plug in: verify the session; on a 401 renew it with the refresh token
	// (verify, renew, store the new tokens, else return authenticated: false
	// with redirectTo "/login" and logout: true)
	async check(_params: CheckParams): Promise<CheckResponse> {
		try {
			return {
				authenticated: true,
			};
		} catch (error) {
			return {
				authenticated: false,
				redirectTo: "/login",
				logout: true,
				error: {
					type: "provider_auth_check",
					message: (error as Error)?.message || "Authentication Failed",
				},
			};
		}
	}

	// Plug in: call the logout API (e.g. send the refresh token as a Bearer
	// token), then `deleteCookies`
	async logout(): Promise<AuthActionResponse> {
		try {
			return {
				success: true,
				redirectTo: "/login",
			};
		} catch (error) {
			return {
				success: false,
				error: {
					type: "provider_auth_logout",
					message: (error as Error)?.message || "Logout Failed",
				},
			};
		}
	}

	// Plug in: fetch the profile and map it to UserInfo, including `access`
	async getIdentity<T = UserInfo | null>(): Promise<T> {
		try {
			return MOCK_USER as T;
		} catch {
			return null as T;
		}
	}

	// Plug in: call the forgot-password API
	async forgotPassword({
		redirectTo,
	}: ForgotPasswordParams): Promise<AuthActionResponse> {
		try {
			return {
				success: true,
				redirectTo,
			};
		} catch (error) {
			return {
				success: false,
				error: {
					type: "provider_auth_forgot_password",
					message: (error as Error)?.message || "Request Failed",
				},
			};
		}
	}

	// Plug in: call the update-password API with the reset token
	async updatePassword({
		redirectTo,
	}: UpdatePasswordParams): Promise<AuthActionResponse> {
		try {
			return {
				success: true,
				redirectTo,
			};
		} catch (error) {
			return {
				success: false,
				error: {
					type: "provider_auth_update_password",
					message: (error as Error)?.message || "Update Failed",
				},
			};
		}
	}
}
