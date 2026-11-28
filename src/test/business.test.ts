import { describe, expect, it } from "vitest";
import { business } from "../lib/business";
describe("Dados públicos confirmados", () => {
  it("preserva o link exato do Maps fornecido pelo responsável", () =>
    expect(business.maps).toBe(
      "https://www.google.com/maps/search/?api=1&query=Mirin+Ps+Encanador&query_place_id=ChIJU8fp0BI-5wsRO4dx_ISHejU&",
    ));
  it("usa o telefone informado", () => expect(business.telephone).toBe("tel:+5547992680053"));
  it("encaminha o WhatsApp para o número informado", () =>
    expect(new URL(business.whatsapp).pathname).toBe("/5547992680053"));
  it("mantém a avaliação fornecida", () => expect(business.rating).toBe(4.9));
  it("mantém a quantidade de avaliações fornecida", () => expect(business.reviewCount).toBe(44));
  it("mantém o endereço cadastrado", () =>
    expect(business.address).toBe(
      "R. Jardim Germânico, 864 - Itoupavazinha, Blumenau - SC, 89066-321",
    ));
  it("abre o perfil correto no Google", () =>
    expect(new URL(business.maps).searchParams.get("query_place_id")).toBe(
      "ChIJU8fp0BI-5wsRO4dx_ISHejU",
    ));
});
