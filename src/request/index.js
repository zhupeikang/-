import axios from "axios";
import { BASE_URL, DEFAULT_CONFIG } from "@/request/config";
import {
    requestInterceptor,
    responseInterceptor
} from "@/request/interceptors";

// 创建axios实例的函数
function createInstance(baseUrlKey = "default") {
    const instance = axios.create({
        ...DEFAULT_CONFIG,
        baseURL: BASE_URL[baseUrlKey] || BASE_URL.default
    });

    // 挂载拦截器
    requestInterceptor(instance);
    responseInterceptor(instance);

    return instance;
}

// 默认实例（使用默认baseURL）
const http = createInstance();
//
// // 创建其他实例
// const httpMock = createInstance("mock");
// const httpExternal = createInstance("external");

// 封装通用请求方法
const createRequest = (instance) => ({
    get(url, params, config = {}) {
        return instance.get(url, { params, ...config });
    },
    post(url, data, config = {}) {
        return instance.post(url, data, config);
    },
    put(url, data, config = {}) {
        return instance.put(url, data, config);
    },
    delete(url, config = {}) {
        return instance.delete(url, config);
    }
});

// 导出不同实例的请求方法
export const defaultHttp = createRequest(http);
// export const mockHttp = createRequest(httpMock);
// export const externalHttp = createRequest(httpExternal);

// 默认导出默认实例
export default defaultHttp;
