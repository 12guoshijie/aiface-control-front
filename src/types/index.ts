// 用户相关
export interface UserInfo {
    work_no: string
    full_name: string
    role: 'admin' | 'user'
    phone?: string
    dept?: string
    position?: string
    is_active?: boolean
}

// 考勤相关
export interface AttendanceRecord {
    record_id: number
    work_no: string
    full_name: string
    verify_time: string
    verify_result: 'success' | 'fail'
    similarity: number
    verify_device: string
}

// API响应格式
export interface BaseResponse<T = any> {
    code: number
    msg: string
    data: T
}

// 登录响应
export interface LoginResponseData {
    access_token: string
    token_type: string
    user_info: UserInfo
    }

export type LoginResponse = BaseResponse<LoginResponseData>

// 员工信息（用于管理表格）
export interface Employee extends UserInfo {
    user_id?: number
    create_time?: string
    update_time?: string
}