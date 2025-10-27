# 煙鬼 SMOKE GHOST - 電商平台部署指南

## 🚀 快速部署

### 1. 環境準備

#### 系統要求
- Node.js 16.0+ 
- MongoDB 4.4+
- Nginx (生產環境)
- SSL 憑證

#### 環境變數設定
創建 `.env` 文件：

```env
# 服務器設定
NODE_ENV=production
PORT=3000

# 數據庫
MONGODB_URI=mongodb://localhost:27017/smokeghost
# 或使用 MongoDB Atlas
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/smokeghost

# JWT 密鑰
JWT_SECRET=your-super-secret-jwt-key-here

# Email 設定
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password

# Stripe 支付
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key
STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key

# 文件上傳
UPLOAD_PATH=uploads
MAX_FILE_SIZE=5242880

# 安全設定
BCRYPT_ROUNDS=12
SESSION_SECRET=your-session-secret
```

### 2. 本地開發部署

```bash
# 克隆項目
git clone https://github.com/smokeghost/ecommerce-platform.git
cd ecommerce-platform

# 安裝依賴
npm install

# 啟動 MongoDB (如果使用本地)
mongod

# 啟動開發服務器
npm run dev
```

### 3. 生產環境部署

#### 使用 PM2 部署

```bash
# 安裝 PM2
npm install -g pm2

# 構建項目
npm run build

# 啟動應用
pm2 start server.js --name "smokeghost-api"

# 設定開機自啟
pm2 startup
pm2 save
```

#### 使用 Docker 部署

創建 `Dockerfile`：

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .

RUN mkdir -p uploads

EXPOSE 3000

CMD ["npm", "start"]
```

創建 `docker-compose.yml`：

```yaml
version: '3.8'

services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - MONGODB_URI=mongodb://mongo:27017/smokeghost
    depends_on:
      - mongo
    volumes:
      - ./uploads:/app/uploads

  mongo:
    image: mongo:5.0
    ports:
      - "27017:27017"
    volumes:
      - mongo_data:/data/db

volumes:
  mongo_data:
```

部署命令：

```bash
docker-compose up -d
```

### 4. Nginx 配置

創建 `/etc/nginx/sites-available/smokeghost`：

```nginx
server {
    listen 80;
    server_name smokeghost.com www.smokeghost.com;
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name smokeghost.com www.smokeghost.com;

    # SSL 憑證
    ssl_certificate /path/to/ssl/certificate.crt;
    ssl_certificate_key /path/to/ssl/private.key;
    
    # SSL 設定
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers ECDHE-RSA-AES256-GCM-SHA512:DHE-RSA-AES256-GCM-SHA512;
    ssl_prefer_server_ciphers off;
    ssl_session_cache shared:SSL:10m;

    # 安全標頭
    add_header X-Frame-Options DENY;
    add_header X-Content-Type-Options nosniff;
    add_header X-XSS-Protection "1; mode=block";
    add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;

    # 文件上傳大小限制
    client_max_body_size 10M;

    # API 代理
    location /api {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }

    # 靜態文件
    location /uploads {
        alias /path/to/app/uploads;
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    # 前端文件
    location / {
        root /var/www/smokeghost;
        try_files $uri $uri/ /index.html;
        
        # 緩存設定
        location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
            expires 1y;
            add_header Cache-Control "public, immutable";
        }
    }

    # Gzip 壓縮
    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_types text/plain text/css text/xml text/javascript application/javascript application/xml+rss application/json;
}
```

啟用配置：

```bash
sudo ln -s /etc/nginx/sites-available/smokeghost /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

### 5. SSL 憑證設定

#### 使用 Let's Encrypt

```bash
# 安裝 Certbot
sudo apt install certbot python3-certbot-nginx

# 獲取憑證
sudo certbot --nginx -d smokeghost.com -d www.smokeghost.com

# 設定自動續期
sudo crontab -e
# 添加：0 12 * * * /usr/bin/certbot renew --quiet
```

### 6. 數據庫設定

#### MongoDB Atlas (推薦)

1. 註冊 [MongoDB Atlas](https://www.mongodb.com/atlas)
2. 創建集群
3. 設定網絡訪問白名單
4. 創建數據庫用戶
5. 獲取連接字符串

#### 本地 MongoDB

```bash
# Ubuntu/Debian
sudo apt install mongodb

# 啟動服務
sudo systemctl start mongodb
sudo systemctl enable mongodb

# 創建數據庫和用戶
mongo
> use smokeghost
> db.createUser({
    user: "smokeghost",
    pwd: "your-password",
    roles: ["readWrite"]
  })
```

### 7. CDN 設定

#### Cloudflare (推薦)

1. 註冊 Cloudflare 帳戶
2. 添加域名
3. 更新 DNS 記錄
4. 啟用 SSL/TLS
5. 設定緩存規則

#### AWS CloudFront

1. 創建 CloudFront 分發
2. 設定源服務器
3. 配置緩存行為
4. 設定 SSL 憑證

### 8. 監控和日誌

#### 使用 PM2 監控

```bash
# 查看狀態
pm2 status

# 查看日誌
pm2 logs smokeghost-api

# 監控面板
pm2 monit
```

#### 設定日誌輪轉

創建 `ecosystem.config.js`：

```javascript
module.exports = {
  apps: [{
    name: 'smokeghost-api',
    script: 'server.js',
    instances: 'max',
    exec_mode: 'cluster',
    env: {
      NODE_ENV: 'production',
      PORT: 3000
    },
    log_file: './logs/combined.log',
    out_file: './logs/out.log',
    error_file: './logs/error.log',
    log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
    max_memory_restart: '1G'
  }]
};
```

### 9. 備份策略

#### 數據庫備份

```bash
# 創建備份腳本
#!/bin/bash
DATE=$(date +%Y%m%d_%H%M%S)
mongodump --uri="mongodb://localhost:27017/smokeghost" --out="/backup/mongodb_$DATE"
tar -czf "/backup/mongodb_$DATE.tar.gz" "/backup/mongodb_$DATE"
rm -rf "/backup/mongodb_$DATE"

# 設定定時備份
crontab -e
# 添加：0 2 * * * /path/to/backup-script.sh
```

#### 文件備份

```bash
# 備份上傳文件
rsync -av /path/to/app/uploads/ /backup/uploads/
```

### 10. 性能優化

#### 數據庫索引

```javascript
// 在 MongoDB 中創建索引
db.products.createIndex({ "name": "text", "description": "text" })
db.products.createIndex({ "brand": 1, "category": 1 })
db.orders.createIndex({ "user": 1, "createdAt": -1 })
db.users.createIndex({ "email": 1 })
```

#### Redis 緩存

```bash
# 安裝 Redis
sudo apt install redis-server

# 在應用中使用 Redis
npm install redis
```

### 11. 安全設定

#### 防火牆設定

```bash
# UFW 防火牆
sudo ufw enable
sudo ufw allow 22
sudo ufw allow 80
sudo ufw allow 443
sudo ufw deny 3000
```

#### 定期安全更新

```bash
# 設定自動更新
sudo apt install unattended-upgrades
sudo dpkg-reconfigure unattended-upgrades
```

### 12. 部署檢查清單

- [ ] 環境變數設定完成
- [ ] 數據庫連接正常
- [ ] SSL 憑證有效
- [ ] Nginx 配置正確
- [ ] 防火牆設定完成
- [ ] 備份策略實施
- [ ] 監控系統運行
- [ ] 性能測試通過
- [ ] 安全掃描完成
- [ ] 文檔更新完成

### 13. 故障排除

#### 常見問題

1. **端口被佔用**
   ```bash
   sudo lsof -i :3000
   sudo kill -9 PID
   ```

2. **MongoDB 連接失敗**
   ```bash
   sudo systemctl status mongodb
   sudo systemctl restart mongodb
   ```

3. **Nginx 配置錯誤**
   ```bash
   sudo nginx -t
   sudo systemctl reload nginx
   ```

4. **SSL 憑證過期**
   ```bash
   sudo certbot renew
   sudo systemctl reload nginx
   ```

### 14. 維護命令

```bash
# 重啟應用
pm2 restart smokeghost-api

# 查看資源使用
pm2 monit

# 更新代碼
git pull origin main
npm install
pm2 restart smokeghost-api

# 清理日誌
pm2 flush

# 備份數據庫
mongodump --db smokeghost --out /backup/$(date +%Y%m%d)
```

---

## 📞 技術支援

如有部署問題，請聯繫：
- Email: tech@smokeghost.com
- 文檔: https://docs.smokeghost.com
- GitHub: https://github.com/smokeghost/ecommerce-platform
