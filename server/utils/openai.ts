import OpenAI from 'openai'
import { HttpsProxyAgent } from 'https-proxy-agent'

let client: OpenAI | null = null

export function useOpenAI(): OpenAI {
  if (!client) {
    const config = useRuntimeConfig()
    const proxy = config.proxyUrl || process.env.HTTPS_PROXY || process.env.https_proxy || process.env.HTTP_PROXY || process.env.http_proxy

    const options: ConstructorParameters<typeof OpenAI>[0] = {
      apiKey: config.openaiApiKey,
    }

    if (proxy) {
      options.httpAgent = new HttpsProxyAgent(proxy)
    }

    client = new OpenAI(options)
  }
  return client
}
