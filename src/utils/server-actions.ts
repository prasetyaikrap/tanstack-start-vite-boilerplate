import { createServerFn } from "@tanstack/react-start";
import z from "zod";
import type { CookieTypeServer } from "@/types";
import {
	deleteCookiesServerFn,
	getCookiesServerFn,
	setCookiesServerFn,
} from "./helper.server";
import { getLinkMetadataServerFn } from "./link-metadata.server";

export const setCookies = createServerFn({ method: "POST" })
	.validator(z.custom<CookieTypeServer[]>())
	.handler(async ({ data }) => setCookiesServerFn(data));

export const getCookies = createServerFn({ method: "GET" })
	.validator(z.array(z.string()))
	.handler(async ({ data }) => getCookiesServerFn(data));

// The title and description of a web page, read by the server (the browser can't: CORS). Empty when it can't be read
export const getLinkMetadata = createServerFn({ method: "POST" })
	.validator(z.object({ url: z.string().max(2048) }))
	.handler(async ({ data }) => getLinkMetadataServerFn(data.url));

export const deleteCookies = createServerFn({ method: "POST" })
	.validator(z.array(z.object({ name: z.string() })))
	.handler(async ({ data }) => deleteCookiesServerFn(data));
