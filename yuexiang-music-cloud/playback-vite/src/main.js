import { createApp, ref, computed } from 'vue'
import './style.css'

const API_BASE = 'http://localhost:8080/api'
const MEDIA_BASE = 'http://localhost:8080/media/'
const api = (path, options = {}) => fetch(API_BASE + path, { credentials: 'include', ...options }).then(async response => {
  const data = await response.json().catch(() => ({}))
  if (!response.ok) throw Error(data.message || '请求失败，请检查服务是否启动')
  return data
})

const app = {
  setup() {
    const user = ref(null), login = ref({ username: 'listener', password: '123456' })
    const songs = ref([]), likes = ref([]), keyword = ref(''), register = ref(false)
    const message = ref(''), view = ref('all'), file = ref(null), songName = ref(''), loading = ref(false)
    const isSinger = computed(() => user.value?.role === 'SINGER')
    const visibleSongs = computed(() => view.value === 'likes' ? likes.value : songs.value)
    const likedIds = computed(() => new Set(likes.value.map(item => item.id)))
    async function signin() { loading.value = true; try { if (register.value) { await api('/auth/register', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(login.value) }); register.value = false; message.value = '注册成功，请使用新账号登录' } else { user.value = await api('/auth/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(login.value) }); await refresh() } } catch (error) { message.value = error.message } finally { loading.value = false } }
    async function refresh() { if (!user.value) return; songs.value = await api('/songs?keyword=' + encodeURIComponent(keyword.value)); if (user.value.role === 'LISTENER') likes.value = await api('/likes'); view.value = 'all' }
    async function showLikes() { likes.value = await api('/likes'); view.value = 'likes' }
    async function toggleLike(id) { await api('/likes/' + id, { method: likedIds.value.has(id) ? 'DELETE' : 'POST' }); await refresh() }
    async function upload() { if (!file.value || !songName.value.trim()) { message.value = '请填写歌曲名称并选择 MP3 文件'; return } const form = new FormData(); form.append('name', songName.value); form.append('file', file.value); await api('/songs', { method: 'POST', body: form }); songName.value = ''; file.value = null; message.value = '歌曲发布成功'; await refresh() }
    async function logout() { await api('/auth/logout', { method: 'POST' }); user.value = null; songs.value = []; likes.value = [] }
    return { user, login, songs, likes, keyword, register, message, view, visibleSongs, isSinger, likedIds, signin, refresh, showLikes, toggleLike, upload, logout, songName, file, loading, MEDIA_BASE }
  },
  template: `<main class="site-shell">
    <section v-if="!user" class="login-page"><div class="login-intro"><p class="eyebrow">MUSIC DREAMER · 2025</p><h1>把喜欢的声音，<em>留在此刻。</em></h1><p class="intro-copy">发现新旋律，收藏每一次心动。悦享音乐为你的日常留一段安静的背景。</p><div class="sound-mark"><span></span><span></span><span></span><span></span><span></span></div><p class="micro-copy">搜索 · 播放 · 收藏 · 分享</p></div>
      <section class="auth-panel"><div class="brand-line"><span class="brand-dot"></span><span>悦享音乐</span></div><h2>{{ register ? '创建你的账号' : '欢迎回来' }}</h2><p class="muted">{{ register ? '注册后即可收藏喜欢的歌曲' : '登录后继续你的音乐旅程' }}</p><form @submit.prevent="signin" class="auth-form"><label>用户名<input v-model="login.username" autocomplete="username" placeholder="输入用户名"></label><label>密码<input v-model="login.password" type="password" autocomplete="current-password" placeholder="输入密码"></label><button class="primary wide" type="submit" :disabled="loading">{{ loading ? '请稍候…' : (register ? '注册账号' : '进入音乐空间') }}</button></form><p class="feedback" v-if="message">{{ message }}</p><button class="text-button" @click="register=!register; message=''">{{ register ? '已有账号？返回登录' : '还没有账号？注册一个' }}</button><div class="demo-note"><strong>演示账号</strong><span>listener / singer / admin</span><small>统一密码 123456</small></div></section></section>
    <section v-else class="music-page"><header class="topbar"><div class="brand-line"><span class="brand-dot"></span><span>悦享音乐</span></div><div class="user-menu"><span class="user-avatar">{{ user.username.slice(0,1).toUpperCase() }}</span><span>{{ user.username }}</span><span class="role-label">{{ user.role }}</span><button class="text-button" @click="logout">退出</button></div></header><div class="content-wrap"><div class="welcome-row"><div><p class="eyebrow">YOUR MUSIC SPACE</p><h1>{{ view === 'likes' ? '我的喜欢' : '今天听点什么？' }}</h1></div><div class="track-count">{{ visibleSongs.length }} <span>首歌曲</span></div></div><div class="toolbar"><div class="search-box"><span>⌕</span><input v-model="keyword" @keyup.enter="refresh" placeholder="搜索歌曲或歌手"><button @click="refresh">搜索</button></div><button v-if="user.role==='LISTENER'" class="ghost-button" :class="{active:view==='likes'}" @click="showLikes">♡ 我的喜欢</button><button v-if="view==='likes'" class="ghost-button" @click="refresh">全部歌曲</button></div>
      <div v-if="isSinger" class="upload-panel"><div><p class="eyebrow">FOR ARTISTS</p><h2>发布一首新歌</h2><p class="muted">让更多人听见你的作品。</p></div><div class="upload-form"><input v-model="songName" placeholder="歌曲名称"><label class="file-picker">{{ file ? file.name : '选择 MP3 文件' }}<input type="file" accept="audio/mpeg" @change="file=$event.target.files[0]"></label><button class="primary" @click="upload">发布歌曲</button></div><p class="feedback" v-if="message">{{ message }}</p></div>
      <div class="song-grid"><article v-for="(s,index) in visibleSongs" :key="s.id" class="song-card"><div class="cover-art" :class="'tone-'+(index%4)"><span>{{ String(index+1).padStart(2,'0') }}</span><b>♪</b></div><div class="song-info"><p class="song-kicker">{{ s.singer }}</p><h3>{{ s.name }}</h3><audio controls :src="MEDIA_BASE+s.file_key"></audio><button v-if="user.role==='LISTENER'" class="like-button" :class="{liked:likedIds.has(s.id)}" @click="toggleLike(s.id)">{{ likedIds.has(s.id) ? '♥ 已收藏' : '♡ 收藏歌曲' }}</button></div></article></div><div v-if="!visibleSongs.length" class="empty-state"><strong>还没有找到歌曲</strong><span>换个关键词试试看</span></div></div></section>
  </main>`
}

createApp(app).mount('#app')
