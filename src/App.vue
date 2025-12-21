<script setup>
    import { getCategoryAPI } from '@/apis/testAPI';
    import { onMounted } from 'vue';
    import { RouterView } from 'vue-router';

    onMounted(() => {
        getCategoryAPI().then(res => {
            console.log(res);
        }).catch(err => {
            console.log(err);
        })
    })

</script>

<template>

    <!-- 一级路由出口组件 -->
    <RouterView/>

    <el-button type="primary">i am button</el-button>

        <div style="padding: 20px">
        <el-button type="primary">Primary Color</el-button>
        <el-button type="success">Success Color</el-button>
        <el-button type="warning">Warning Color</el-button>
        <el-button type="danger">Danger Color</el-button>
        <!-- 移除了不支持的 error 类型按钮 -->
    </div>
    
    <!-- 添加更多可以验证主题色的组件 -->
    <div style="padding: 20px">
        <el-alert title="Success Alert" type="success" show-icon />
        <el-alert title="Warning Alert" type="warning" show-icon />
        <el-alert title="Error Alert" type="error" show-icon />
    </div>

    <div class="test">
        test scss
    </div>
</template>

<style scoped lang="scss">
    .test {
        color: $xtxColor;
    }
</style>
