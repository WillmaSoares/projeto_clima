import axios from "axios";
import type { ClimaCompleto } from "./interfaces/ClimaCompleto";
const nomesPermitidos: Record<string, string> = {
  "inglaterra": "London",
  "londres": "London",
  "joao pessoa": "João Pessoa"
}
export const fetchWeatherData = async (
  cidade: string
): Promise<ClimaCompleto> => {
  try {
    const cidadeFormatada = cidade.trim().toLowerCase();
    const consulta = nomesPermitidos[cidadeFormatada] || cidade;
    const response = await axios.get("/api/clima", {
      params: { cidade: consulta },
    });
    return response.data;
  } catch (error) {
    console.error("Erro ao buscar dados do clima:", error);
    throw new Error("Não foi possível obter os dados do clima.");
  }
};