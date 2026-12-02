import { authProvider } from "./auth-provider";
import { mockProvider } from "./mock-provider";
import { showcaseProvider } from "./showcase-provider";

export const dataProviders = {
	auth: authProvider(),
	default: mockProvider(),
	showcase: showcaseProvider(),
};
