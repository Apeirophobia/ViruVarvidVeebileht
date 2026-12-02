import { createApp } from 'vue'
import App from './App.vue'
import './style.css'
import router from "./router";
import {createRouter, createWebHistory} from "vue-router";

const app = createApp(App);

app.use(router);

app.mount('#app');

