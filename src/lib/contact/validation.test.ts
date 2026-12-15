import { describe, expect, it } from "vitest";
import {
  formatPhone,
  isValidEmail,
  isValidInternationalPhone,
  isValidMessage,
  isValidName,
  isValidPhone,
  isValidSubject,
  maskEmail,
  maskName,
  toDisplayName,
  toInternationalPhone,
} from "./validation";

describe("name", () => {
  it("masks to uppercase letters only", () => {
    expect(maskName("joão  d'ávila 123!@")).toBe("JOÃO D'ÁVILA ");
  });
  it("validates", () => {
    expect(isValidName("ANA")).toBe(true);
    expect(isValidName("JEAN-LUC D'ÁVILA")).toBe(true);
    expect(isValidName("A")).toBe(false);
    expect(isValidName("   ")).toBe(false);
    expect(isValidName("- '")).toBe(false);
  });
  it("turns the uppercase input back into a readable name for e-mails", () => {
    expect(toDisplayName("MARIA DA SILVA-COSTA D'ÁVILA")).toBe("Maria da Silva-Costa D'Ávila");
  });
});

describe("email", () => {
  it("masks to uppercase without spaces or accents", () => {
    expect(maskEmail(" joão.silva+x@gmail.com ")).toBe("JOAO.SILVA+X@GMAIL.COM");
  });
  it.each(["A@B.CO", "joao.silva+tag@empresa.com.br", "X_1@SUB.DOMAIN.DEV"])("accepts %s", (v) => {
    expect(isValidEmail(v)).toBe(true);
  });
  it.each(["", "A", "A@B", "A@B.C", "A..B@C.COM", ".A@C.COM", "A.@C.COM", "A@-C.COM", "A@C..COM", "A@@C.COM", "A B@C.COM", "A@C.123"])(
    "rejects %s",
    (v) => {
      expect(isValidEmail(v)).toBe(false);
    }
  );
});

describe("phone", () => {
  it("applies the Brazilian mask for mobile and landline", () => {
    expect(formatPhone("85981234567", "+55")).toBe("(85) 98123-4567");
    expect(formatPhone("8532123456", "+55")).toBe("(85) 3212-3456");
    expect(formatPhone("85", "+55")).toBe("85");
  });
  it("drops a pasted/autofilled country code and the trunk zero", () => {
    expect(formatPhone("+55 85 98123-4567", "+55")).toBe("(85) 98123-4567");
    expect(formatPhone("085981234567", "+55")).toBe("(85) 98123-4567");
    expect(formatPhone("07911123456", "+44")).toBe("7911 123456");
  });
  it("applies other masks", () => {
    expect(formatPhone("2125550123", "+1")).toBe("(212) 555-0123");
    expect(formatPhone("912345678", "+351")).toBe("912 345 678");
    expect(formatPhone("54 9 11 1234", "+")).toBe("+549111234");
  });
  it.each([
    ["(85) 98123-4567", "+55"],
    ["(85) 3212-3456", "+55"],
    ["(212) 555-0123", "+1"],
    ["912 345 678", "+351"],
    ["+5491112345678", "+"],
  ])("accepts %s in %s", (v, code) => {
    expect(isValidPhone(v, code)).toBe(true);
  });
  it.each([
    ["", "+55"],
    ["(85) 98123-456", "+55"], // incomplete
    ["(20) 98123-4567", "+55"], // area code 20 doesn't exist
    ["(85) 88123-4567", "+55"], // 11 digits must start with 9
    ["(85) 9212-3456", "+55"], // landline starts with 2-5
    ["(99) 99999-9999", "+55"], // repeated digit
    ["(112) 555-0123", "+1"],
    ["+1234", "+"],
    ["123", "+999"],
  ])("rejects %s in %s", (v, code) => {
    expect(isValidPhone(v, code)).toBe(false);
  });
  it("round-trips through the international format sent to the server", () => {
    expect(toInternationalPhone("(85) 98123-4567", "+55")).toBe("+55 (85) 98123-4567");
    expect(toInternationalPhone("+5491112345678", "+")).toBe("+5491112345678");
    expect(isValidInternationalPhone("+55 (85) 98123-4567")).toBe(true);
    expect(isValidInternationalPhone("+351 912 345 678")).toBe(true);
    expect(isValidInternationalPhone("+5491112345678")).toBe(true);
    expect(isValidInternationalPhone("+55 (20) 98123-4567")).toBe(false);
    expect(isValidInternationalPhone("85981234567")).toBe(false);
  });
});

describe("subject and message", () => {
  it("only accepts the listed subjects", () => {
    expect(isValidSubject("curriculo")).toBe(true);
    expect(isValidSubject("")).toBe(false);
    expect(isValidSubject("toString")).toBe(false);
  });
  it("requires a minimum message length, ignoring outer spaces", () => {
    expect(isValidMessage("x".repeat(20))).toBe(true);
    expect(isValidMessage("  curta                   ")).toBe(false);
    expect(isValidMessage("x".repeat(5001))).toBe(false);
  });
});
