import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

// Bootstrap 5
// import 'bootstrap/dist/css/bootstrap.min.css'
// Bootstrap 5
import 'bootstrap/dist/js/bootstrap.bundle.min.js'   // ✅ 這一行一定要有
import './assets/styles/main.scss'
import 'bootstrap-icons/font/bootstrap-icons.css'

createApp(App).use(router).mount('#app')