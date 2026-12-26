import Vue from 'vue';import ElementUI from 'element-ui';import 'element-ui/lib/theme-chalk/index.css';import VueRouter from 'vue-router';import Vuex from 'vuex';import axios from 'axios';import App from './App.vue';
Vue.use(ElementUI);Vue.use(VueRouter);Vue.use(Vuex);Vue.prototype.$http=axios.create({baseURL:'http://localhost:8080/api',withCredentials:true});
const store=new Vuex.Store({state:{user:null},mutations:{setUser(s,u){s.user=u}}});const router=new VueRouter({routes:[{path:'/',component:App}]});new Vue({router,store,render:h=>h(App)}).$mount('#app');
