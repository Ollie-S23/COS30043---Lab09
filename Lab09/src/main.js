import { createApp } from 'vue'
import router from './router'
import App from './App.vue'
import './assets/main.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import Paginate from 'vuejs-paginate-next'

createApp(App).use(router).use(Paginate).mount('#app')