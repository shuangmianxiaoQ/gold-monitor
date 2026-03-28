export const POLL_INTERVAL_SECONDS = 30;

export const GOLD_SYMBOL = "AU99.99";

export const icbcConfig = {
  accountGoldUrl:
    process.env.ICBC_ACCOUNT_GOLD_URL ??
    "https://api.icbc.com.cn/openapi/贵金属/账户贵金属行情",
  marketGoldUrl:
    process.env.ICBC_MARKET_GOLD_URL ??
    "https://api.icbc.com.cn/openapi/贵金属/黄金市场行情",
  authHeader: process.env.ICBC_AUTH_HEADER ?? "",
  authToken: process.env.ICBC_AUTH_TOKEN ?? ""
};

export const hasUsableDb = Boolean(process.env.DATABASE_URL);
