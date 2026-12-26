# 悦享音乐系统

悦享音乐系统是一个基于 Spring Cloud 微服务架构开发的音乐播放与后台管理系统，提供用户登录、歌曲浏览、搜索、播放、收藏、歌手上传和管理员歌曲管理等功能。

## 项目结构

- `gateway-service` 网关服务，端口 8080
- `auth-service` 认证服务，端口 8081
- `music-service` 音乐业务服务，端口 8083
- `admin-service` 后台管理服务，端口 8084
- `admin-vue-cli` Vue CLI 后台管理端，端口 8085
- `playback-vite` Vite 音乐播放端，端口 5173
- `media` 音乐演示素材
- `docker-compose.demo.yml` Redis 配置文件

## 技术环境

- Spring Boot
- Spring Cloud Alibaba
- Spring Cloud Gateway
- Nacos 2.4.2
- MySQL 8
- Redis
- Vue 2
- Vue CLI
- Vue 3
- Vite
- Element UI
- Maven

## 运行环境

- JDK 17
- Maven 3.9 或更高版本
- Node.js 18 或更高版本
- MySQL 8
- Redis 7 或更高版本
- Nacos 2.4.2

## 启动基础服务

启动 MySQL、Redis 和 Nacos，默认配置如下：

- MySQL：`localhost:3306`
- Redis：`localhost:6379`
- Nacos：`127.0.0.1:8848`

数据库账号可以通过环境变量配置：

```powershell
$env:MUSIC_DB_USER = "root"
$env:MUSIC_DB_PASSWORD = "你的MySQL密码"
```

## 启动后端服务

在 IDEA 中分别运行四个服务的启动类，也可以在对应目录执行：

```powershell
mvn spring-boot:run
```

需要启动的服务包括：

1. `auth-service`
2. `music-service`
3. `admin-service`
4. `gateway-service`

## 启动播放端

```powershell
cd playback-vite
npm install
npm run dev
```

播放端地址：

`http://localhost:5173`

## 启动后台管理端

```powershell
cd admin-vue-cli
npm install
npm run serve -- --port 8085
```

后台管理端地址：

`http://localhost:8085`

## 演示账号

| 角色 | 账号 | 密码 |
|---|---|---|
| 管理员 | `admin` | `123456` |
| 歌手 | `singer` | `123456` |
| 听众 | `listener` | `123456` |

## 主要功能

### 听众端

- 用户登录和注册
- 歌曲列表浏览
- 按歌曲名称或歌手搜索
- MP3 音乐播放
- 收藏和取消收藏
- 查看我的喜欢

### 歌手端

- 歌手登录
- MP3 歌曲上传
- 查看已上传歌曲

### 管理端

- 管理员登录
- 查看歌曲列表
- 查看歌手信息
- 歌曲上架和下架
- 刷新歌曲数据

## 数据库说明

项目首次运行时会根据 `music-service/src/main/resources/schema.sql` 初始化数据库和基础演示数据。
