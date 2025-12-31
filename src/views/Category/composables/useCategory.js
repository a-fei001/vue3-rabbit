import { onMounted, ref } from 'vue';
import { useRoute } from 'vue-router';
import { getCategoryAPI } from '@/apis/category'
import { onBeforeRouteUpdate } from 'vue-router';
export function useCategory() {
    const categoryData = ref({})
    const route = useRoute()
    const getCategory = async (id = route.params.id) => {
        const res = await getCategoryAPI(id)
        categoryData.value = res.result
    }

    onBeforeRouteUpdate((to) => {
        console.log('路由变化了')
        // 发送请求需要使用最新的路由参数
        getCategory(to.params.id)
    })

    onMounted(() => {
        getCategory()
    })
    
    return {
        categoryData
    }
}