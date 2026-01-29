<template>
    <div class="camera-container">
        <h1>摄像头打卡页面</h1>
        <p>由小息开发</p>
        <div class="links">
            <router-link to="/login">返回登录</router-link> |
            <router-link to="/admin/employee">管理员入口</router-link>
        </div>
    </div>
</template>

<style scoped>
.camera-container {
    padding: 40px;
}

.links {
    margin-top: 20px;
}
</style>