import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import pinia from "@/store";
import router from '@/router';
import 'virtual:uno.css'


export function createAppEntry() {
    const app = createApp(App)
    app.use(pinia).use(router).mount('#app')
}
