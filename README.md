# 煙鬼 SMOKE GHOST - 奢華電子煙具配件電商平台

<div align="center">
  <img src="https://images.unsplash.com/photo-1590508144888-b54b8e2b1d46?w=200&h=200&fit=crop&crop=center" alt="煙鬼 SMOKE GHOST Logo" width="200" height="200">
  
  <h1>煙鬼 SMOKE GHOST</h1>
  <p><strong>奢華電子煙具配件專家</strong></p>
  
  [![Node.js](https://img.shields.io/badge/Node.js-18+-green.svg)](https://nodejs.org/)
  [![MongoDB](https://img.shields.io/badge/MongoDB-4.4+-green.svg)](https://www.mongodb.com/)
  [![Express](https://img.shields.io/badge/Express-4.18+-blue.svg)](https://expressjs.com/)
  [![License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
  [![Status](https://img.shields.io/badge/Status-Production%20Ready-success.svg)](https://smokeghost.com)
</div>

## 🌟 項目簡介

煙鬼 SMOKE GHOST 是一個達到**LV級別**的奢華電子煙具配件電商平台，提供精緻的用戶體驗、完整的電商功能和專業的後台管理系統。

### ✨ 核心特色

- 🎨 **LV級別UI設計** - 奢華質感的用戶界面
- 🛒 **完整電商功能** - 商品展示、購物車、支付、訂單管理
- 🔍 **高級商品展示** - 360度旋轉、放大鏡、多角度圖片
- 💳 **多種支付方式** - 信用卡、銀行轉帳、貨到付款
- 📊 **專業後台管理** - 數據分析、庫存管理、客戶管理
- 🔒 **安全支付系統** - SSL加密、安全驗證、訂單追蹤
- 📱 **響應式設計** - 完美適配各種設備
- ⚡ **高性能架構** - Node.js + MongoDB + Redis

## 🚀 快速開始

### 環境要求

- Node.js 16.0+
- MongoDB 4.4+
- npm 8.0+

### 安裝步驟

1. **克隆項目**
   ```bash
   git clone https://github.com/smokeghost/ecommerce-platform.git
   cd ecommerce-platform
   ```

2. **安裝依賴**
   ```bash
   npm install
   ```

3. **環境配置**
   ```bash
   cp .env.example .env
   # 編輯 .env 文件，設定必要的環境變數
   ```

4. **啟動數據庫**
   ```bash
   # 本地 MongoDB
   mongod
   
   # 或使用 Docker
   docker run -d -p 27017:27017 --name mongodb mongo:5.0
   ```

5. **啟動應用**
   ```bash
   # 開發模式
   npm run dev
   
   # 生產模式
   npm start
   ```

6. **訪問應用**
   - 前端: http://localhost:3000
   - 後台: http://localhost:3000/admin-dashboard.html
   - API: http://localhost:3000/api

## 📁 項目結構

```
smokeghost-ecommerce/
├── 📁 frontend/                 # 前端文件
│   ├── index.html              # 首頁
│   ├── product-detail.html     # 商品詳情頁
│   ├── checkout.html           # 結帳頁面
│   └── admin-dashboard.html    # 後台管理
├── 📁 backend/                 # 後端文件
│   ├── server.js              # 主服務器文件
│   ├── 📁 models/             # 數據模型
│   │   ├── User.js           # 用戶模型
│   │   ├── Product.js        # 商品模型
│   │   ├── Order.js          # 訂單模型
│   │   └── Category.js       # 分類模型
│   ├── 📁 routes/           # 路由文件
│   ├── 📁 middleware/        # 中間件
│   └── 📁 utils/             # 工具函數
├── 📁 uploads/               # 上傳文件
├── 📁 docs/                  # 文檔
├── package.json              # 項目配置
├── DEPLOYMENT.md             # 部署指南
└── README.md                 # 項目說明
```

## 🎯 功能特色

### 🛍️ 前端功能

#### 奢華首頁設計
- **品牌展示** - 精選品牌展示區
- **商品推薦** - 智能推薦系統
- **動畫效果** - 流暢的動畫過渡
- **響應式布局** - 完美適配各種設備

#### 高級商品展示
- **360度旋轉** - 自動/手動旋轉模式
- **放大鏡功能** - 商品細節查看
- **多角度圖片** - 縮圖切換
- **商品規格** - 詳細規格展示
- **用戶評價** - 評分和評論系統

#### 智能購物車
- **實時更新** - 即時價格計算
- **利潤顯示** - 預估利潤展示
- **數量調整** - 靈活的數量控制
- **側邊欄設計** - 優雅的購物體驗

#### 安全結帳流程
- **三步結帳** - 配送資訊 → 支付方式 → 確認訂單
- **多種支付** - 信用卡、銀行轉帳、貨到付款
- **安全驗證** - 表單驗證和錯誤提示
- **訂單追蹤** - 完整的訂單狀態管理

### 🔧 後台管理

#### 儀表板
- **數據概覽** - 總營收、訂單數、客戶數、利潤
- **圖表分析** - 銷售趨勢、熱銷商品
- **實時統計** - 動態數據更新
- **快速操作** - 常用功能快速訪問

#### 商品管理
- **商品CRUD** - 完整的商品管理功能
- **圖片上傳** - 多圖片上傳和預覽
- **庫存管理** - 庫存監控和預警
- **分類管理** - 商品分類和標籤
- **批量操作** - 批量編輯和匯出

#### 訂單管理
- **訂單列表** - 完整的訂單信息
- **狀態管理** - 訂單狀態更新
- **客戶信息** - 客戶詳細信息
- **利潤分析** - 訂單利潤計算
- **訂單追蹤** - 物流信息管理

#### 客戶管理
- **客戶列表** - 客戶基本信息
- **消費記錄** - 購買歷史和統計
- **客戶分級** - VIP客戶管理
- **數據匯出** - 客戶數據匯出

#### 數據分析
- **銷售分析** - 銷售趨勢和統計
- **客戶分析** - 客戶行為分析
- **商品分析** - 商品表現分析
- **財務分析** - 收入和利潤分析

### 🔒 安全功能

#### 用戶認證
- **JWT認證** - 安全的用戶認證
- **密碼加密** - bcrypt密碼加密
- **會話管理** - 安全的會話控制
- **權限控制** - 角色權限管理

#### 支付安全
- **SSL加密** - 全站HTTPS加密
- **PCI合規** - 支付卡行業標準
- **防欺詐** - 風險檢測和防護
- **安全日誌** - 完整的操作日誌

#### 數據保護
- **數據加密** - 敏感數據加密存儲
- **備份策略** - 定期數據備份
- **訪問控制** - 細粒度權限控制
- **審計日誌** - 完整的操作記錄

## 🛠️ 技術架構

### 前端技術
- **HTML5** - 語義化標記
- **CSS3** - 現代CSS特性
- **JavaScript ES6+** - 現代JavaScript
- **響應式設計** - 移動優先設計
- **動畫效果** - CSS3動畫和過渡

### 後端技術
- **Node.js** - 服務器運行環境
- **Express.js** - Web應用框架
- **MongoDB** - NoSQL數據庫
- **Mongoose** - MongoDB對象建模
- **JWT** - 身份驗證
- **Multer** - 文件上傳處理

### 第三方服務
- **Stripe** - 支付處理
- **Nodemailer** - 郵件發送
- **Cloudinary** - 圖片存儲
- **Redis** - 緩存和會話存儲

### 開發工具
- **ESLint** - 代碼質量檢查
- **Prettier** - 代碼格式化
- **Jest** - 單元測試
- **Supertest** - API測試
- **PM2** - 進程管理

## 📊 API 文檔

### 認證接口

#### 用戶註冊
```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "張三",
  "email": "zhang@example.com",
  "password": "password123",
  "phone": "0912345678"
}
```

#### 用戶登錄
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "zhang@example.com",
  "password": "password123"
}
```

### 商品接口

#### 獲取商品列表
```http
GET /api/products?page=1&limit=10&category=pod&brand=SP2
Authorization: Bearer <token>
```

#### 獲取商品詳情
```http
GET /api/products/:id
Authorization: Bearer <token>
```

#### 創建商品 (管理員)
```http
POST /api/products
Authorization: Bearer <admin-token>
Content-Type: multipart/form-data

{
  "name": "商品名稱",
  "description": "商品描述",
  "brand": "SP2",
  "category": "category-id",
  "costPrice": 5.5,
  "sellPrice": 12.8,
  "stock": 100,
  "images": [file1, file2]
}
```

### 訂單接口

#### 創建訂單
```http
POST /api/orders
Authorization: Bearer <token>
Content-Type: application/json

{
  "items": [
    {
      "product": "product-id",
      "quantity": 2,
      "price": 12.8,
      "costPrice": 5.5
    }
  ],
  "shippingAddress": {
    "name": "張三",
    "phone": "0912345678",
    "email": "zhang@example.com",
    "street": "台北市信義區信義路五段7號",
    "city": "台北市",
    "zipCode": "110"
  },
  "paymentMethod": "credit"
}
```

#### 獲取訂單列表
```http
GET /api/orders?page=1&limit=10&status=pending
Authorization: Bearer <token>
```

### 支付接口

#### 創建支付意圖
```http
POST /api/payments/create-payment-intent
Authorization: Bearer <token>
Content-Type: application/json

{
  "amount": 100.00,
  "currency": "twd"
}
```

## 🚀 部署指南

### 生產環境部署

詳細的部署指南請參考 [DEPLOYMENT.md](DEPLOYMENT.md)

#### 快速部署 (Docker)

```bash
# 使用 Docker Compose
docker-compose up -d

# 或使用 PM2
npm install -g pm2
pm2 start server.js --name "smokeghost-api"
pm2 startup
pm2 save
```

#### 環境變數設定

```env
NODE_ENV=production
PORT=3000
MONGODB_URI=mongodb://localhost:27017/smokeghost
JWT_SECRET=your-super-secret-jwt-key
STRIPE_SECRET_KEY=sk_live_your_stripe_secret_key
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
```

## 🧪 測試

### 運行測試

```bash
# 單元測試
npm test

# API測試
npm run test:api

# 端到端測試
npm run test:e2e

# 測試覆蓋率
npm run test:coverage
```

### 測試數據

```bash
# 創建測試數據
npm run seed

# 清理測試數據
npm run clean
```

## 📈 性能優化

### 前端優化
- **圖片優化** - WebP格式、懶加載
- **代碼分割** - 按需加載
- **緩存策略** - 瀏覽器緩存優化
- **CDN加速** - 靜態資源CDN

### 後端優化
- **數據庫索引** - 查詢性能優化
- **Redis緩存** - 熱點數據緩存
- **連接池** - 數據庫連接優化
- **壓縮** - Gzip壓縮

### 監控指標
- **響應時間** - API響應時間監控
- **錯誤率** - 錯誤率統計
- **吞吐量** - 請求處理能力
- **資源使用** - CPU、內存使用率

## 🔧 開發指南

### 代碼規範

```bash
# 代碼檢查
npm run lint

# 代碼格式化
npm run format

# 修復代碼問題
npm run lint:fix
```

### Git 工作流

```bash
# 功能開發
git checkout -b feature/new-feature
git add .
git commit -m "feat: add new feature"
git push origin feature/new-feature

# 創建 Pull Request
# 代碼審查後合併到 main 分支
```

### 版本管理

使用 [Semantic Versioning](https://semver.org/) 版本管理：

- `MAJOR` - 不兼容的API變更
- `MINOR` - 向後兼容的功能新增
- `PATCH` - 向後兼容的問題修復

## 🤝 貢獻指南

我們歡迎社區貢獻！請遵循以下步驟：

1. **Fork 項目**
2. **創建功能分支** (`git checkout -b feature/AmazingFeature`)
3. **提交變更** (`git commit -m 'Add some AmazingFeature'`)
4. **推送分支** (`git push origin feature/AmazingFeature`)
5. **創建 Pull Request**

### 貢獻類型

- 🐛 **Bug修復** - 修復現有問題
- ✨ **新功能** - 添加新功能
- 📚 **文檔** - 改進文檔
- 🎨 **UI/UX** - 改進用戶界面
- ⚡ **性能** - 性能優化
- 🔒 **安全** - 安全改進

## 📞 技術支援

### 獲取幫助

- 📧 **Email**: tech@smokeghost.com
- 📖 **文檔**: https://docs.smokeghost.com
- 🐛 **問題報告**: [GitHub Issues](https://github.com/smokeghost/ecommerce-platform/issues)
- 💬 **討論**: [GitHub Discussions](https://github.com/smokeghost/ecommerce-platform/discussions)

### 商業支援

如需商業技術支援或定制開發服務，請聯繫：

- 📧 **Email**: business@smokeghost.com
- 📞 **電話**: +886 123 456 789
- 🌐 **官網**: https://smokeghost.com

## 📄 授權協議

本項目採用 [MIT License](LICENSE) 授權協議。

## 🙏 致謝

感謝以下開源項目和服務：

- [Express.js](https://expressjs.com/) - Web應用框架
- [MongoDB](https://www.mongodb.com/) - 數據庫
- [Stripe](https://stripe.com/) - 支付處理
- [Font Awesome](https://fontawesome.com/) - 圖標庫
- [Google Fonts](https://fonts.google.com/) - 字體服務

---

<div align="center">
  <p>由 <strong>煙鬼 SMOKE GHOST</strong> 團隊開發</p>
  <p>© 2024 煙鬼 SMOKE GHOST. 保留所有權利.</p>
</div>