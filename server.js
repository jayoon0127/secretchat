const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: '*' }
});

const PORT = process.env.PORT || 3000;
const MAX_MESSAGES = 100;
const messages = [];
const users = new Map();

app.use(express.static(path.join(__dirname, 'public')));
app.get('/', (_, res) => {
  res.sendFile(path.join(__dirname, 'public', 'chat-room.html'));
});
app.get('/healthz', (_, res) => res.status(200).send('ok'));

io.on('connection', (socket) => {
  socket.emit('chat:init', {
    messages,
    onlineCount: users.size
  });

  socket.on('user:join', (nickname) => {
    const clean = String(nickname || '').trim().slice(0, 20);
    if (!clean) {
      socket.emit('chat:error', '닉네임을 입력해 주세요.');
      return;
    }

    users.set(socket.id, clean);
    socket.emit('user:joined', clean);
    io.emit('chat:system', {
      text: `${clean}님이 입장했어요.`,
      time: new Date().toISOString(),
      onlineCount: users.size
    });
  });

  socket.on('chat:send', (text) => {
    const nickname = users.get(socket.id);
    const clean = String(text || '').trim().slice(0, 300);

    if (!nickname) {
      socket.emit('chat:error', '먼저 닉네임을 입력하고 입장해 주세요.');
      return;
    }
    if (!clean) return;

    const message = {
      id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
      nickname,
      text: clean,
      time: new Date().toISOString()
    };

    messages.push(message);
    if (messages.length > MAX_MESSAGES) messages.shift();
    io.emit('chat:message', message);
  });

  socket.on('disconnect', () => {
    const nickname = users.get(socket.id);
    if (nickname) {
      users.delete(socket.id);
      io.emit('chat:system', {
        text: `${nickname}님이 퇴장했어요.`,
        time: new Date().toISOString(),
        onlineCount: users.size
      });
    }
  });
});

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
