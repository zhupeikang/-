// interceptors.js
// import { ElMessage } from "element-plus";  // 按需替换您的UI组件库

// 请求拦截器
export const requestInterceptor = (instance) => {
    instance.interceptors.request.use(
        config => {
            // 这里添加全局请求逻辑
            console.log(config)
            // 示例：自动携带token
            const token = localStorage.getItem("token");
            if (token) {
                config.headers.Authorization = `Bearer ${token}`;
            }
            return config;
        },
        error => {
            return Promise.reject(error);
        }
    );
};

// 响应拦截器
export const responseInterceptor = (instance) => {
    instance.interceptors.response.use(
        response => {
            // 这里处理全局响应逻辑
            // 示例：直接返回data字段
            if (response.data?.code === 200) {
                return response.data.data;
            }
            return Promise.reject(response.data?.message || "Error");
        },
        error => {
            // 这里处理HTTP错误状态码
            let message = "";
            if (error.response) {
                switch (error.response.status) {
                    case 400:
                        message = "请求参数错误";
                        break;
                    case 401:
                        message = "认证失败，请重新登录";
                        // 这里可以触发退出登录逻辑
                        break;
                    case 404:
                        message = "请求资源不存在";
                        break;
                    case 500:
                        message = "服务器内部错误";
                        break;
                    default:
                        message = `连接出错 (${error.response.status})!`;
                }
            } else {
                message = "网络连接异常，请检查网络！";
            }
            // ElMessage.error(message);
            return Promise.reject(error);
        }
    );
};
