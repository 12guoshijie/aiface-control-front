import axios from 'axios'
import type { BaseResponse } from '@/types' 
import { ElMessage } from 'element-plus'

// 创建axios实例
const request = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000',
    timeout: 30000,
    })

    // 请求拦截器
    request.interceptors.request.use(
    (config) => {
        // 添加token
        const token = localStorage.getItem('access_token')
        if (token) {
        config.headers.Authorization = `Bearer ${token}`
        }
        
        // 文件上传特殊处理
        if (config.data instanceof FormData) {
        config.headers['Content-Type'] = 'multipart/form-data'
        config.timeout = 60000 // 文件上传延长超时
        }
        
        return config
    },
    (error) => {
        return Promise.reject(error)
    }
    )

    // 响应拦截器
    request.interceptors.response.use(
    (response) => {
        const res = response.data as BaseResponse
        
        // 处理你的后端响应格式
        if (res.code === 200) {
        return res.data || res
        } else if (res.code === 401) {
        // token过期，清除登录状态
        localStorage.removeItem('access_token')
        localStorage.removeItem('user_info')
        window.location.href = '/login'
        ElMessage.warning('登录已过期，请重新登录')
        return Promise.reject(new Error(res.msg || '未授权'))
        } else {
        ElMessage.error(res.msg || '请求失败')
        return Promise.reject(new Error(res.msg || '请求失败'))
        }
    },
    (error) => {
        console.error('请求错误:', error)
        
        if (error.response?.status === 401) {
        localStorage.removeItem('access_token')
        window.location.href = '/login'
        ElMessage.warning('请先登录')
        } else if (error.code === 'ECONNABORTED') {
        ElMessage.error('请求超时，请检查网络')
        } else if (error.response?.status === 500) {
        ElMessage.error('服务器内部错误')
        } else {
        ElMessage.error(error.message || '网络错误')
        }
        
        return Promise.reject(error)
    }
)

export default request