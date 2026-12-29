 export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ erro: 'Método não permitido' });
  }
const cidade = req.query.cidade;
  if (typeof cidade !== 'string' || !cidade.trim() || cidade.length > 100) {
    return res.status(400).json({ erro: 'Informe uma cidade válida' });
  }
const chave = process.env.WEATHER_API_KEY;
  if (!chave) {
    return res.status(500).json({ erro: 'Serviço não configurado' });
  }
   try {
    const url = new URL('https://api.weatherapi.com/v1/forecast.json');
    url.search = new URLSearchParams({
      key: chave,
      q: cidade.trim(),
      days: '3',
      aqi: 'no',
      alerts: 'no',
      lang: 'pt',
    }).toString();
const resposta = await fetch(url, { signal: AbortSignal.timeout(10000) });
    if (!resposta.ok) {
      return res.status(502).json({ erro: 'Não foi possível consultar o clima' });
    }
    const dados = await resposta.json();
    res.setHeader('Cache-Control', 'no-store');
    return res.status(200).json(dados);
  } catch {
    return res.status(502).json({ erro: 'Não foi possível consultar o clima' });
  }
}
