export const PROVIDERS = {
  gemini: { env: "GEMINI_API_KEY", model: "gemini-3.8-flash", url: "https://generativelanguage.googleapis.com/v1beta/models" },
  openai: { env: "OPENAI_API_KEY", model: "gpt-6-luna", url: "https://api.openai.com/v1/chat/completions" },
  anthropic: { env: "ANTHROPIC_API_KEY", model: "claude-haiku-5-5", url: "https://api.anthropic.com/v1/messages" },
  openrouter: { env: "OPENROUTER_API_KEY", model: "google/gemini-3.8-flash", url: "https://openrouter.ai/api/v1/chat/completions" },
  ollama: { env: "", model: "llama3.2", url: "http://localhost:11434/v1/chat/completions" },
};
export type Provider = keyof typeof PROVIDERS;

export async function complete(provider: Provider, model: string, system: string, user: string): Promise<string> {
  const { env, url } = PROVIDERS[provider];
  const key = env ? process.env[env] : "";
  if (env && !key) throw new Error(`Set ${env} first, or switch: gg config provider <name>`);

  let target = url;
  let headers: Record<string, string> = key ? { authorization: `Bearer ${key}` } : {};
  let body: object = { model, messages: [{ role: "system", content: system }, { role: "user", content: user }] };
  if (provider === "gemini") {
    target = `${url}/${model}:generateContent`;
    headers = { "x-goog-api-key": key! };
    body = { systemInstruction: { parts: [{ text: system }] }, contents: [{ role: "user", parts: [{ text: user }] }] };
  } else if (provider === "anthropic") {
    headers = { "x-api-key": key!, "anthropic-version": "2023-06-01" };
    body = { model, system, max_tokens: 2000, messages: [{ role: "user", content: user }] };
  }

  for (let attempt = 1; ; attempt++) {
    const res = await fetch(target, {
      method: "POST",
      headers: { "content-type": "application/json", ...headers },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(60_000),
    });
    if ([429, 503, 529].includes(res.status) && attempt < 3) {
      await new Promise((r) => setTimeout(r, attempt * 2000));
      continue;
    }
    if (!res.ok) throw new Error(`${provider} ${res.status}: ${(await res.text()).slice(0, 300)}`);
    const data: any = await res.json();
    const text: string | undefined =
      provider === "gemini" ? data.candidates?.[0]?.content?.parts?.map((p: any) => p.text ?? "").join("")
      : provider === "anthropic" ? data.content?.map((p: any) => p.text ?? "").join("")
      : data.choices?.[0]?.message?.content;
    if (!text?.trim()) throw new Error(`${provider} returned an empty response.`);
    return text.trim();
  }
}
