// src/api/request.ts
import axios, { type AxiosInstance, type AxiosRequestConfig, type AxiosResponse } from 'axios';

// 定义统一的返回结构
interface Result<T = any> {
  code: number;
  message: string;
  data: T;
}

class Request {
  private instance: AxiosInstance;

  constructor(config: AxiosRequestConfig) {
    this.instance = axios.create(config);

    // 响应拦截器：多级异常捕捉
    this.instance.interceptors.response.use(
      (response: AxiosResponse) => {
        const { code, message, data } = response.data;
        if (code === 200) {
          return data; // 直接返回业务数据
        } else {
          // 业务逻辑错误处理 (如 token 过期)
          console.error(`业务错误: ${message}`);
          return Promise.reject(new Error(message));
        }
      },
      (error) => {
        // 网络层面错误处理
        let msg = '网络异常';
        if (error.response && error.response.status === 404) msg = '接口未找到';
        if (error.response && error.response.status === 500) msg = '服务器错误';
        
        console.error(`网络错误: ${msg}`);
        return Promise.reject(error);
      }
    );
  }

  // Promisify 封装，利用泛型定义返回值
  get<T>(url: string, params?: object): Promise<Result<T>> {
    return this.instance.get(url, { params });
  }
}

export default new Request({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 5000,
});