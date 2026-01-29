import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'

// 定义路由
const routes: RouteRecordRaw[] = [
    {
        path: '/',
        redirect: '/camera',
    },
    {
        path: '/login',
        name: 'Login',
        component: () => import('@/views/Login.vue'),
        meta: { requiresAuth: false, title: '登录' },
    },
    {
        path: '/register',
        name: 'Register',
        component: () => import('@/views/Register.vue'),
        meta: { requiresAuth: false, title: '注册' },
    },
    {
        path: '/camera',
        name: 'CameraAttendance',
        component: () => import('@/views/CameraAttendance.vue'),
        meta: { requiresAuth: true, title: '人脸打卡' },
    },
    {
        path: '/admin',
        name: 'Admin',
        component: () => import('@/views/admin/AdminLayout.vue'),
        meta: { requiresAuth: true, requiresAdmin: true },
        children: [
        {
            path: 'employee',
            name: 'EmployeeManagement',
            component: () => import('@/views/admin/EmployeeManagement.vue'),
            meta: { title: '员工管理' },
        },
        {
            path: 'attendance',
            name: 'AttendanceVisualization',
            component: () => import('@/views/admin/AttendanceVisualization.vue'),
            meta: { title: '考勤统计' },
        },
        ],
    },
    // 404页面
    {
        path: '/:pathMatch(.*)*',
        name: 'NotFound',
        component: () => import('@/views/NotFound.vue'),
    },
]

// 创建路由实例
const router = createRouter({
    history: createWebHistory(),
    routes,
})

// 路由守卫
router.beforeEach((to, from, next) => {
  // 设置页面标题
    const title = to.meta.title as string
    if (title) {
        document.title = `${title} - 人脸考勤系统`
    } else {
        document.title = '人脸考勤系统'
    }
    
    next()
})

export default router