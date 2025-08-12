export const BASE_URL = {
    default: import.meta.env.VITE_API_BASEURL || "/api",      // 默认接口地址
    mock: "https://mock.example.com",                    // Mock服务器
    external: "https://api.example.com/external"         // 第三方接口
};

export const DEFAULT_CONFIG = {
    timeout: 10000,
    headers: {
        "Content-Type": "application/json;charset=UTF-8"
    }
};
