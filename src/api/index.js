import defaultHttp from "@/request/index.js";

const Api = {
    LOGIN:'posts',
}
export const login = (data) => defaultHttp.post(Api.LOGIN, data)
