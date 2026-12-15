import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { resolve4, resolveMx } from "node:dns/promises";
import { emailDomainAcceptsMail } from "./email-domain.server";

vi.mock("node:dns/promises", () => ({ resolve4: vi.fn(), resolveMx: vi.fn() }));

const dnsError = (code: string) => Object.assign(new Error(code), { code });

beforeEach(() => {
  vi.mocked(resolveMx).mockReset();
  vi.mocked(resolve4).mockReset();
});
afterEach(() => vi.useRealTimers());

describe("emailDomainAcceptsMail", () => {
  it("accepts a domain with MX records", async () => {
    vi.mocked(resolveMx).mockResolvedValue([{ exchange: "mx.gmail.com", priority: 5 }]);
    expect(await emailDomainAcceptsMail("ana@gmail.com")).toBe(true);
    expect(resolveMx).toHaveBeenCalledWith("gmail.com");
  });

  it("rejects a domain that doesn't exist", async () => {
    vi.mocked(resolveMx).mockRejectedValue(dnsError("ENOTFOUND"));
    vi.mocked(resolve4).mockRejectedValue(dnsError("ENOTFOUND"));
    expect(await emailDomainAcceptsMail("ana@gmail.con")).toBe(false);
  });

  it("falls back to the A record when there is no MX", async () => {
    vi.mocked(resolveMx).mockRejectedValue(dnsError("ENODATA"));
    vi.mocked(resolve4).mockResolvedValue(["1.2.3.4"]);
    expect(await emailDomainAcceptsMail("ana@site.com")).toBe(true);
  });

  it("rejects a null MX", async () => {
    vi.mocked(resolveMx).mockResolvedValue([{ exchange: "", priority: 0 }]);
    expect(await emailDomainAcceptsMail("ana@example.com")).toBe(false);
  });

  it("lets the message through when DNS itself fails or hangs", async () => {
    vi.mocked(resolveMx).mockRejectedValue(dnsError("ESERVFAIL"));
    expect(await emailDomainAcceptsMail("ana@gmail.com")).toBe(true);

    vi.useFakeTimers();
    vi.mocked(resolveMx).mockReturnValue(new Promise(() => {}));
    const pending = emailDomainAcceptsMail("ana@gmail.com");
    await vi.advanceTimersByTimeAsync(3000);
    expect(await pending).toBe(true);
  });
});
