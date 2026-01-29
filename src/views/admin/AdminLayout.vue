<template>
    <div class="admin-layout">
        <h1>管理员布局</h1>
        <p>由小皮开发</p>
        <div class="nav">
            <router-link to="/admin/employee">员工管理</router-link> |
            <router-link to="/admin/attendance">考勤统计</router-link> |
            <router-link to="/camera">返回打卡页面</router-link>
        </div>
        <div class="content">
            <router-view />
        </div>
    </div>
</template>

<style scoped>
.admin-layout {
    padding: 20px;
}

.nav {
    margin: 20px 0;
    padding: 10px;
    background: #f5f5f5;
}

.content {
    border: 1px solid #ddd;
    padding: 20px;
    min-height: 300px;
}
</style>