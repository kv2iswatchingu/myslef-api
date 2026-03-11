const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');
const logger = require('morgan');

const indexRouter = require('./routes/index');

const adArticlesRouter = require('./routes/admin/articles');
//const dynamicRouter = require('./routes/dynamic/dynamic');
//const tokenRouter = require('./routes/token/token');
//const usersRouter = require('./routes/users');


const app = express();
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*'); // 允許所有域名
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS'); // 允許的方法
  res.setHeader('Access-Control-Allow-Headers', '*'); // 允許的請求頭
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Headers', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  next();
})


// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'jade');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', indexRouter);
//app.use('/users', usersRouter);
app.use('/admin/articles', adArticlesRouter);
//app.use('/login', tokenRouter);
//app.use('/dynamic', dynamicRouter);

module.exports = app;


//开启多cpu调度 
// if (require.main === module){

//   const cluster = require('cluster');
//   const http = require('http');
//   const numCPUs = require('os').cpus().length; // 获取CPU核心数

//   if (cluster.isPrimary) {
//   console.log(`主进程 ${process.pid} 正在运行`);
//   // 根据CPU核心数创建子进程
//   for (let i = 0; i < numCPUs; i++) {
//     //setTimeout(() => {
//       cluster.fork(); // 创建子进程
//     //}, 3000);
//   }
//   // 监听子进程退出事件
//   cluster.on('exit', (worker, code, signal) => {
//     console.log(`子进程 ${worker.process.pid} 已退出`);
//     // 可以在这里重新创建子进程，实现自动恢复
//     //cluster.fork();
//   });
// } else {
//   // 子进程共享同一个端口
//   http.createServer((req, res) => {
//     res.writeHead(200);
//     res.end(`你好世界！来自进程 ${process.pid}\n`);
//   }).listen(3000);

//   console.log(`子进程 ${process.pid} 已启动`);
// }
// }

//biru kakayaki flashbakari
//yatsunokake