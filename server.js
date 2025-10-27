const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const nodemailer = require('nodemailer');
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const rateLimit = require('express-rate-limit');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static('uploads'));

// Rate limiting
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100 // limit each IP to 100 requests per windowMs
});
app.use(limiter);

// Database connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/smokeghost', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
});

// Models
const User = require('./models/User');
const Product = require('./models/Product');
const Order = require('./models/Order');
const Category = require('./models/Category');

// Authentication middleware
const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({ error: 'Access token required' });
    }

    jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key', (err, user) => {
        if (err) {
            return res.status(403).json({ error: 'Invalid token' });
        }
        req.user = user;
        next();
    });
};

// Admin middleware
const requireAdmin = (req, res, next) => {
    if (req.user.role !== 'admin') {
        return res.status(403).json({ error: 'Admin access required' });
    }
    next();
};

// File upload configuration
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const uploadPath = 'uploads/products';
        if (!fs.existsSync(uploadPath)) {
            fs.mkdirSync(uploadPath, { recursive: true });
        }
        cb(null, uploadPath);
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
    }
});

const upload = multer({
    storage: storage,
    limits: {
        fileSize: 5 * 1024 * 1024 // 5MB limit
    },
    fileFilter: (req, file, cb) => {
        if (file.mimetype.startsWith('image/')) {
            cb(null, true);
        } else {
            cb(new Error('Only image files are allowed'), false);
        }
    }
});

// Email configuration
const transporter = nodemailer.createTransporter({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

// Routes

// Authentication routes
app.post('/api/auth/register', async (req, res) => {
    try {
        const { name, email, password, phone } = req.body;

        // Check if user already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ error: 'User already exists' });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create user
        const user = new User({
            name,
            email,
            password: hashedPassword,
            phone,
            role: 'customer'
        });

        await user.save();

        // Generate token
        const token = jwt.sign(
            { userId: user._id, email: user.email, role: user.role },
            process.env.JWT_SECRET || 'your-secret-key',
            { expiresIn: '24h' }
        );

        res.status(201).json({
            message: 'User created successfully',
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.post('/api/auth/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        // Find user
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ error: 'Invalid credentials' });
        }

        // Check password
        const isValidPassword = await bcrypt.compare(password, user.password);
        if (!isValidPassword) {
            return res.status(400).json({ error: 'Invalid credentials' });
        }

        // Generate token
        const token = jwt.sign(
            { userId: user._id, email: user.email, role: user.role },
            process.env.JWT_SECRET || 'your-secret-key',
            { expiresIn: '24h' }
        );

        res.json({
            message: 'Login successful',
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Product routes
app.get('/api/products', async (req, res) => {
    try {
        const { page = 1, limit = 10, category, brand, search, sort = 'createdAt' } = req.query;
        const query = { status: 'active' };

        // Apply filters
        if (category) query.category = category;
        if (brand) query.brand = brand;
        if (search) {
            query.$or = [
                { name: { $regex: search, $options: 'i' } },
                { description: { $regex: search, $options: 'i' } }
            ];
        }

        const products = await Product.find(query)
            .sort({ [sort]: -1 })
            .limit(limit * 1)
            .skip((page - 1) * limit)
            .populate('category', 'name');

        const total = await Product.countDocuments(query);

        res.json({
            products,
            totalPages: Math.ceil(total / limit),
            currentPage: page,
            total
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/api/products/:id', async (req, res) => {
    try {
        const product = await Product.findById(req.params.id).populate('category', 'name');
        if (!product) {
            return res.status(404).json({ error: 'Product not found' });
        }
        res.json(product);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.post('/api/products', authenticateToken, requireAdmin, upload.array('images', 5), async (req, res) => {
    try {
        const {
            name,
            description,
            brand,
            category,
            costPrice,
            sellPrice,
            stock,
            specifications,
            features
        } = req.body;

        const images = req.files ? req.files.map(file => file.path) : [];

        const product = new Product({
            name,
            description,
            brand,
            category,
            costPrice: parseFloat(costPrice),
            sellPrice: parseFloat(sellPrice),
            stock: parseInt(stock),
            images,
            specifications: JSON.parse(specifications || '[]'),
            features: JSON.parse(features || '[]'),
            status: 'active'
        });

        await product.save();
        res.status(201).json(product);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.put('/api/products/:id', authenticateToken, requireAdmin, upload.array('images', 5), async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) {
            return res.status(404).json({ error: 'Product not found' });
        }

        const updateData = { ...req.body };
        
        // Handle new images
        if (req.files && req.files.length > 0) {
            const newImages = req.files.map(file => file.path);
            updateData.images = [...product.images, ...newImages];
        }

        // Parse JSON fields
        if (updateData.specifications) {
            updateData.specifications = JSON.parse(updateData.specifications);
        }
        if (updateData.features) {
            updateData.features = JSON.parse(updateData.features);
        }

        const updatedProduct = await Product.findByIdAndUpdate(
            req.params.id,
            updateData,
            { new: true }
        );

        res.json(updatedProduct);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.delete('/api/products/:id', authenticateToken, requireAdmin, async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) {
            return res.status(404).json({ error: 'Product not found' });
        }

        // Delete associated images
        product.images.forEach(imagePath => {
            if (fs.existsSync(imagePath)) {
                fs.unlinkSync(imagePath);
            }
        });

        await Product.findByIdAndDelete(req.params.id);
        res.json({ message: 'Product deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Order routes
app.get('/api/orders', authenticateToken, async (req, res) => {
    try {
        const { page = 1, limit = 10, status } = req.query;
        const query = {};

        // Admin can see all orders, customers only see their own
        if (req.user.role !== 'admin') {
            query.user = req.user.userId;
        }

        if (status) query.status = status;

        const orders = await Order.find(query)
            .populate('user', 'name email')
            .populate('items.product', 'name images sellPrice')
            .sort({ createdAt: -1 })
            .limit(limit * 1)
            .skip((page - 1) * limit);

        const total = await Order.countDocuments(query);

        res.json({
            orders,
            totalPages: Math.ceil(total / limit),
            currentPage: page,
            total
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.post('/api/orders', authenticateToken, async (req, res) => {
    try {
        const { items, shippingAddress, paymentMethod, notes } = req.body;

        // Calculate totals
        let subtotal = 0;
        let totalCost = 0;

        for (const item of items) {
            const product = await Product.findById(item.product);
            if (!product) {
                return res.status(400).json({ error: `Product ${item.product} not found` });
            }

            subtotal += product.sellPrice * item.quantity;
            totalCost += product.costPrice * item.quantity;
        }

        const shipping = subtotal > 100 ? 0 : 15;
        const tax = subtotal * 0.05;
        const total = subtotal + shipping + tax;
        const profit = subtotal - totalCost;

        const order = new Order({
            user: req.user.userId,
            items,
            shippingAddress,
            paymentMethod,
            notes,
            subtotal,
            shipping,
            tax,
            total,
            totalCost,
            profit,
            status: 'pending'
        });

        await order.save();

        // Send confirmation email
        const user = await User.findById(req.user.userId);
        await sendOrderConfirmationEmail(user.email, order);

        res.status(201).json(order);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.put('/api/orders/:id/status', authenticateToken, requireAdmin, async (req, res) => {
    try {
        const { status } = req.body;
        const order = await Order.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true }
        ).populate('user', 'name email');

        if (!order) {
            return res.status(404).json({ error: 'Order not found' });
        }

        // Send status update email
        await sendOrderStatusUpdateEmail(order.user.email, order);

        res.json(order);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Payment routes
app.post('/api/payments/create-payment-intent', authenticateToken, async (req, res) => {
    try {
        const { amount, currency = 'twd' } = req.body;

        const paymentIntent = await stripe.paymentIntents.create({
            amount: Math.round(amount * 100), // Convert to cents
            currency,
            metadata: {
                userId: req.user.userId
            }
        });

        res.json({
            clientSecret: paymentIntent.client_secret
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Category routes
app.get('/api/categories', async (req, res) => {
    try {
        const categories = await Category.find({ status: 'active' });
        res.json(categories);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.post('/api/categories', authenticateToken, requireAdmin, async (req, res) => {
    try {
        const category = new Category(req.body);
        await category.save();
        res.status(201).json(category);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Analytics routes
app.get('/api/analytics/dashboard', authenticateToken, requireAdmin, async (req, res) => {
    try {
        const { period = '30d' } = req.query;
        
        // Calculate date range
        const now = new Date();
        const startDate = new Date();
        
        switch (period) {
            case '7d':
                startDate.setDate(now.getDate() - 7);
                break;
            case '30d':
                startDate.setDate(now.getDate() - 30);
                break;
            case '90d':
                startDate.setDate(now.getDate() - 90);
                break;
            case '1y':
                startDate.setFullYear(now.getFullYear() - 1);
                break;
        }

        // Get analytics data
        const [
            totalRevenue,
            totalOrders,
            totalCustomers,
            totalProfit,
            topProducts,
            recentOrders
        ] = await Promise.all([
            Order.aggregate([
                { $match: { createdAt: { $gte: startDate }, status: 'completed' } },
                { $group: { _id: null, total: { $sum: '$total' } } }
            ]),
            Order.countDocuments({ createdAt: { $gte: startDate } }),
            User.countDocuments({ createdAt: { $gte: startDate }, role: 'customer' }),
            Order.aggregate([
                { $match: { createdAt: { $gte: startDate }, status: 'completed' } },
                { $group: { _id: null, total: { $sum: '$profit' } } }
            ]),
            Order.aggregate([
                { $match: { createdAt: { $gte: startDate }, status: 'completed' } },
                { $unwind: '$items' },
                { $group: { _id: '$items.product', quantity: { $sum: '$items.quantity' } } },
                { $lookup: { from: 'products', localField: '_id', foreignField: '_id', as: 'product' } },
                { $unwind: '$product' },
                { $sort: { quantity: -1 } },
                { $limit: 5 }
            ]),
            Order.find({ createdAt: { $gte: startDate } })
                .populate('user', 'name email')
                .sort({ createdAt: -1 })
                .limit(5)
        ]);

        res.json({
            totalRevenue: totalRevenue[0]?.total || 0,
            totalOrders,
            totalCustomers,
            totalProfit: totalProfit[0]?.total || 0,
            topProducts,
            recentOrders
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Email functions
async function sendOrderConfirmationEmail(email, order) {
    try {
        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: email,
            subject: '訂單確認 - 煙鬼 SMOKE GHOST',
            html: `
                <h2>訂單確認</h2>
                <p>親愛的客戶，</p>
                <p>感謝您的訂購！您的訂單編號為：<strong>${order._id}</strong></p>
                <p>訂單總額：¥ ${order.total}</p>
                <p>我們將盡快為您處理訂單。</p>
                <p>如有任何問題，請隨時聯繫我們。</p>
                <br>
                <p>煙鬼 SMOKE GHOST 團隊</p>
            `
        };

        await transporter.sendMail(mailOptions);
    } catch (error) {
        console.error('Email sending failed:', error);
    }
}

async function sendOrderStatusUpdateEmail(email, order) {
    try {
        const statusMap = {
            pending: '待處理',
            processing: '處理中',
            shipped: '已出貨',
            completed: '已完成',
            cancelled: '已取消'
        };

        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: email,
            subject: '訂單狀態更新 - 煙鬼 SMOKE GHOST',
            html: `
                <h2>訂單狀態更新</h2>
                <p>親愛的客戶，</p>
                <p>您的訂單編號 <strong>${order._id}</strong> 狀態已更新為：<strong>${statusMap[order.status]}</strong></p>
                <p>如有任何問題，請隨時聯繫我們。</p>
                <br>
                <p>煙鬼 SMOKE GHOST 團隊</p>
            `
        };

        await transporter.sendMail(mailOptions);
    } catch (error) {
        console.error('Email sending failed:', error);
    }
}

// Error handling middleware
app.use((error, req, res, next) => {
    if (error instanceof multer.MulterError) {
        if (error.code === 'LIMIT_FILE_SIZE') {
            return res.status(400).json({ error: 'File too large' });
        }
    }
    res.status(500).json({ error: error.message });
});

// 404 handler
app.use('*', (req, res) => {
    res.status(404).json({ error: 'Route not found' });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

module.exports = app;
