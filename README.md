# Tuvalu - Interactive Preview Learning Platform
## 图瓦卢 - 互动预习学习平台

An interactive web-based learning platform for English lesson preview, designed for junior high school students to learn about climate change and its impact on Tuvalu.

专为初中生设计的互动预习学习平台，用于学习气候变化及其对图瓦卢影响的英语课程。

---

## 📋 Table of Contents / 目录

- [Features / 功能](#features--功能)
- [System Requirements / 系统要求](#system-requirements--系统要求)
- [Installation / 安装](#installation--安装)
- [Usage / 使用](#usage--使用)
- [Project Structure / 项目结构](#project-structure--项目结构)
- [Data & Privacy / 数据与隐私](#data--privacy--数据与隐私)
- [Troubleshooting / 故障排除](#troubleshooting--故障排除)
- [Support & Contact / 支持与联系](#support--contact--支持与联系)

---

## ✨ Features / 功能

### Core Features / 核心功能

1. **Student Login / 学生登录**
   - Secure student ID validation (1-8 digits)
   - 学号安全验证（1-8位数字）
   - Automatic progress saving
   - 自动保存学习进度

2. **AI Audio Briefing / AI音频播报**
   - 5-minute AI-generated podcast
   - 5分钟AI生成的播客
   - Bilingual subtitles (English/Chinese)
   - 双语字幕（英文/中文）
   - Adjustable playback speed
   - 可调节播放速度
   - Speaker visualization
   - 说话者可视化

3. **Listening Practice / 听力练习**
   - Four listening sections (Paragraphs 1, 2-3, 4-6, 7-8)
   - 四个听力部分（第1、2-3、4-6、7-8段）
   - Audio controls for each section
   - 每个部分的音频控制
   - Multiple choice and fill-in-the-blank questions
   - 多选题和填空题

4. **Adaptive Reading / 自适应阅读**
   - Two difficulty levels (Basic/Advanced)
   - 两个难度级别（基础版/进阶版）
   - Interactive vocabulary highlighting
   - 互动词汇高亮
   - Click-to-define word lookup
   - 点击查看单词定义
   - Word tracking and statistics
   - 词汇追踪和统计

5. **Mind Map / 思维导图**
   - Interactive mind map visualization
   - 互动思维导图可视化
   - Expandable nodes
   - 可展开节点
   - Bilingual content
   - 双语内容

6. **Quiz Module / 测验模块**
   - Multiple choice questions
   - 多项选择题
   - Fill-in-the-blank questions
   - 填空题
   - Immediate feedback
   - 即时反馈
   - Score tracking
   - 分数追踪
   - Retry functionality
   - 重试功能

7. **Discussion / 讨论**
   - Topic-based discussion
   - 基于主题的讨论
   - Character count limit (500)
   - 字数限制（500字）
   - History tracking
   - 历史记录追踪

8. **Data Management / 数据管理**
   - Automatic progress saving
   - 自动保存进度
   - JSON data export
   - JSON数据导出
   - Learning statistics
   - 学习统计
   - Module completion tracking
   - 模块完成追踪

### Technical Features / 技术特性

- **Responsive Design / 响应式设计**
  - Optimized for tablets (768px - 1024px)
  - 为平板优化（768px - 1024px）
  - Touch-friendly interface
  - 触摸友好界面
  - Keyboard accessibility
  - 键盘可访问性

- **Bilingual Support / 双语支持**
  - English/Chinese language toggle
  - 英文/中文语言切换
  - Default: English
  - 默认：英文

- **Progress Tracking / 进度追踪**
  - Local storage persistence
  - 本地存储持久化
  - Module-by-module progress
  - 按模块追踪进度
  - Time tracking
  - 时间追踪

---

## 💻 System Requirements / 系统要求

### Browser Requirements / 浏览器要求

**Recommended / 推荐:**
- Google Chrome 90+ (Recommended)
- Safari 14+ (iOS/macOS)
- Microsoft Edge 90+
- Mozilla Firefox 88+

**Minimum / 最低要求:**
- Any modern browser with ES6 support
- JavaScript enabled
- Local storage enabled

### Device Requirements / 设备要求

**Optimal / 最佳:**
- Tablet (iPad/Android tablet)
- Screen size: 768px - 1024px (landscape preferred)
- 屏幕尺寸：768px - 1024px（横屏优先）
- Built-in audio output
- 内置音频输出
- Keyboard (optional but recommended)
- 键盘（可选但推荐）

**Compatible / 兼容:**
- Desktop computer
- Laptop
- Large smartphone (4.7"+ screen)
- 大屏幕手机（4.7英寸以上屏幕）

### Network Requirements / 网络要求

- **Initial Load / 首次加载:** Required
- 需要网络连接
- **Audio Playback / 音频播放:** Required for first load, then cached
- 首次加载需要网络连接，之后缓存
- **Local Storage / 本地存储:** Required (browser feature)
- 必需（浏览器功能）

---

## 📦 Installation / 安装

### Option 1: Local Testing / 本地测试

#### Method 1: Python HTTP Server / Python HTTP服务器

```bash
# Navigate to project directory / 进入项目目录
cd "D:\项目\深外英语课件\预习"

# Start HTTP server / 启动HTTP服务器
python -m http.server 8000

# Open browser / 打开浏览器
# Navigate to http://localhost:8000
# 访问 http://localhost:8000
```

#### Method 2: Node.js HTTP Server / Node.js HTTP服务器

```bash
# Install http-server globally / 全局安装http-server
npm install -g http-server

# Start server / 启动服务器
http-server -p 8000

# Open browser / 打开浏览器
# Navigate to http://localhost:8000
# 访问 http://localhost:8000
```

#### Method 3: VS Code Live Server / VS Code Live Server

1. Install "Live Server" extension in VS Code
   在VS Code中安装"Live Server"扩展

2. Right-click on `index.html`
   右键点击`index.html`

3. Select "Open with Live Server"
   选择"Open with Live Server"

4. The page will open automatically in your browser
   页面将自动在浏览器中打开

### Option 2: Online Deployment / 在线部署

#### Nginx / Apache / IIS

1. Upload all files to your web server
   将所有文件上传到Web服务器

2. Ensure correct MIME types for audio files:
   确保音频文件的MIME类型正确：
   - `.mp3`: `audio/mpeg`
   - `.m4a`: `audio/mp4`

3. Ensure HTTPS (recommended for production)
   确保HTTPS（生产环境推荐）

#### Cloud Platforms / 云平台

**GitHub Pages:**
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/yourusername/tuvalu-preview.git
git push -u origin main
# Enable GitHub Pages in repository settings
# 在仓库设置中启用GitHub Pages
```

**Vercel / Netlify:**
1. Connect your GitHub repository
   连接GitHub仓库
2. Deploy automatically
   自动部署

---

## 🚀 Usage / 使用

### Getting Started / 开始使用

1. **Open the application / 打开应用**
   - Navigate to the URL or localhost
   - 访问URL或localhost

2. **Login / 登录**
   - Enter your student ID (1-8 digits)
   - 输入学号（1-8位数字）
   - Click "Start Learning"
   - 点击"Start Learning"

3. **Navigate through modules / 浏览模块**
   - Use the navigation tabs at the top
   - 使用顶部导航标签
   - Or use keyboard shortcuts (1-6)
   - 或使用键盘快捷键（1-6）

4. **Complete activities / 完成活动**
   - Audio Briefing: Listen to the 5-minute podcast
     音频播报：收听5分钟播客
   - Listening: Complete audio exercises
     听力：完成音频练习
   - Reading: Read the article with vocabulary support
     阅读：阅读文章，使用词汇支持
   - Mind Map: Explore the interactive mind map
     思维导图：探索互动思维导图
   - Quiz: Test your understanding
     测验：测试理解
   - Discussion: Share your thoughts
     讨论：分享想法

5. **Track your progress / 追踪进度**
   - Progress bar shows overall completion
   - 进度条显示整体完成度
   - Module icons show completion status
   - 模块图标显示完成状态

6. **Export your data / 导出数据**
   - Click "Export Data" in the header
   - 点击顶部的"Export Data"
   - Download your learning data as JSON
   - 下载学习数据为JSON

### Navigation / 导航

**Desktop / Tablet / 桌面 / 平板:**
- Click on navigation tabs
  点击导航标签
- Keyboard shortcuts: 1 (Audio), 2 (Listening), 3 (Reading), 4 (Mind Map), 5 (Quiz), 6 (Discussion)
  键盘快捷键：1（音频）、2（听力）、3（阅读）、4（思维导图）、5（测验）、6（讨论）

**Mobile / 移动端:**
- Horizontal scrolling navigation
  水平滚动导航
- Tap on tabs
  点击标签

### Language Switching / 语言切换

1. Click "EN / 中文" button in header
   点击顶部的"EN / 中文"按钮
2. Interface will update immediately
   界面将立即更新
3. Content will update to selected language
   内容将更新为所选语言

### Audio Controls / 音频控制

**Audio Briefing / 音频播报:**
- Play/Pause button
  播放/暂停按钮
- Progress bar (click to seek)
  进度条（点击跳转）
- Speed controls: 0.5x, 1x, 1.25x, 1.5x
  速度控制：0.5x, 1x, 1.25x, 1.5x
- Toggle translation subtitle
  切换翻译字幕

**Listening Practice / 听力练习:**
- Individual play buttons for each section
  每个部分的独立播放按钮
- Mini audio players
  迷你音频播放器

### Quiz Taking / 参加测验

1. Read each question carefully
   仔细阅读每个问题
2. Select your answer (multiple choice) or type your answer (fill-in-the-blank)
   选择答案（多选题）或输入答案（填空题）
3. Click "Submit" when finished
   完成后点击"Submit"
4. View your score and explanations
   查看分数和解释
5. Click "Retry" to take the quiz again
   点击"Retry"重新参加测验

---

## 📁 Project Structure / 项目结构

```
tuvalu-lesson/
├── index.html                 # Main HTML page / 主HTML页面
├── css/
│   ├── style.css             # Main styles / 主样式
│   ├── responsive.css        # Responsive design / 响应式设计
│   └── animations.css       # Animations / 动画效果
├── js/
│   ├── main.js              # Main application logic / 主应用逻辑
│   ├── login.js            # Login module / 登录模块
│   ├── audio.js            # Audio player controls / 音频播放器控制
│   ├── reading.js          # Reading & mind map / 阅读和思维导图
│   ├── quiz.js             # Quiz & discussion / 测验和讨论
│   ├── data-management.js   # Data export & statistics / 数据导出和统计
│   ├── i18n.js            # Internationalization / 国际化
│   └── utils.js           # Utility functions / 工具函数
├── data/
│   ├── data.js             # App configuration / 应用配置
│   ├── course-content.js   # Lesson content / 课程内容
│   ├── mindmap.js          # Mind map data / 思维导图数据
│   ├── quiz.js             # Quiz questions / 测验题目
│   └── i18n.js            # Translations / 翻译
├── audio/
│   ├── media1.m4a         # Paragraph 1 audio / 第1段音频
│   ├── media2.m4a         # Paragraph 2-3 audio / 第2-3段音频
│   ├── media3.m4a         # Paragraph 4-6 audio / 第4-6段音频
│   ├── media4.m4a         # Paragraph 7-8 audio / 第7-8段音频
│   └── media5.mp3         # Full briefing audio / 完整播报音频
├── test/                   # Test files / 测试文件
└── README.md               # This file / 本文件
```

---

## 🔒 Data & Privacy / 数据与隐私

### Data Storage / 数据存储

- **Location / 位置:** Browser's Local Storage
  浏览器的本地存储
- **Format / 格式:** JSON
- **Persistence / 持久性:** Persistent until cleared
  持久化，直到清除

### Data Collected / 收集的数据

**Student Learning Data / 学生学习数据:**
- Student ID (encrypted/hash)
  学号（加密/哈希）
- Module completion status
  模块完成状态
- Quiz scores and attempts
  测验分数和尝试次数
- Reading level and word clicks
  阅读级别和单词点击
- Discussion posts
  讨论帖子
- Time spent in each module
  每个模块花费的时间
- Device information (type, screen size)
  设备信息（类型、屏幕尺寸）

### Data Privacy / 数据隐私

- **No personal information collected**
  不收集个人信息
- **Data stored locally on user's device**
  数据存储在用户设备本地
- **No data transmitted to external servers**
  不传输数据到外部服务器
- **Student can export and delete their data at any time**
  学生可以随时导出和删除数据

### Data Export / 数据导出

- **Format / 格式:** JSON
- **Content / 内容:** All learning data
  所有学习数据
- **Purpose / 目的:** Student records, teacher review
  学生记录、教师审阅

### Data Deletion / 数据删除

To delete all student data:
要删除所有学生数据：

1. Login with the student ID
  使用学号登录
2. Open browser console (F12)
  打开浏览器控制台（F12）
3. Run: `window.debug.clearData()`
  运行：`window.debug.clearData()`
4. Or clear browser's local storage
  或清除浏览器本地存储

---

## 🔧 Troubleshooting / 故障排除

### Common Issues / 常见问题

**Problem / 问题:** Audio won't play
音频无法播放

**Solutions / 解决方案:**
- Check internet connection (first load only)
  检查网络连接（仅首次加载）
- Check browser audio permissions
  检查浏览器音频权限
- Try a different browser
  尝试不同的浏览器
- Clear browser cache and reload
  清除浏览器缓存并重新加载

**Problem / 问题:** Progress not saving
进度未保存

**Solutions / 解决方案:**
- Check if local storage is enabled
  检查本地存储是否启用
- Check browser settings for local storage
  检查浏览器本地存储设置
- Try Incognito/Private mode (may have restrictions)
  尝试隐身/私人模式（可能有限制）

**Problem / 问题:** Interface not responsive / slow
界面不响应/缓慢

**Solutions / 解决方案:**
- Close other tabs and applications
  关闭其他标签和应用程序
- Clear browser cache
  清除浏览器缓存
- Check internet connection
  检查网络连接
- Use recommended browser (Chrome/Safari)
  使用推荐浏览器（Chrome/Safari）

**Problem / 问题:** Language not switching correctly
语言切换不正确

**Solutions / 解决方案:**
- Refresh the page
  刷新页面
- Clear browser cache
  清除浏览器缓存
- Check if JavaScript is enabled
  检查是否启用了JavaScript

**Problem / 问题:** Quiz score not displaying correctly
测验分数显示不正确

**Solutions / 解决方案:**
- Refresh the page
  刷新页面
- Check browser console for errors
  检查浏览器控制台错误
- Retake the quiz
  重新参加测验

### Browser Compatibility / 浏览器兼容性

**Known Issues / 已知问题:**
- Internet Explorer: Not supported
  Internet Explorer：不支持
- Older browsers (<2019): May have issues
  较旧浏览器（<2019）：可能有问题

**Recommended / 推荐:**
- Chrome 90+
- Safari 14+
- Firefox 88+
- Edge 90+

### Debug Mode / 调试模式

Open browser console (F12) and use debug functions:
打开浏览器控制台（F12）并使用调试功能：

```javascript
// Get current student ID / 获取当前学号
window.debug.getStudentId()

// Get progress / 获取进度
window.debug.getProgress()

// Get statistics / 获取统计
window.debug.getStats()

// Export data / 导出数据
window.debug.exportData()

// Switch language / 切换语言
window.debug.setLanguage('zh')

// Switch module / 切换模块
window.debug.switchModule('reading')
```

---

## 📞 Support & Contact / 支持与联系

### Getting Help / 获取帮助

If you encounter any issues:
如果您遇到任何问题：

1. Check this README first
  首先查看此README
2. Try the Troubleshooting section
  尝试故障排除部分
3. Use Debug Mode to identify issues
  使用调试模式识别问题
4. Contact support with details
  联系支持并提供详细信息

### Contact Information / 联系信息

**For Technical Support / 技术支持:**
- Email: [Your Email]
- 邮箱：[您的邮箱]
- Phone: [Your Phone]
- 电话：[您的电话]

**For Content Questions / 内容问题:**
- Contact your English teacher
  联系英语老师
- Course: EIM U7 P58
  课程：EIM U7 P58

### Feedback / 反馈

We welcome feedback to improve the platform:
我们欢迎反馈以改进平台：

- Bug reports
  错误报告
- Feature requests
  功能请求
- User experience suggestions
  用户体验建议
- Translation improvements
  翻译改进

---

## 📄 License / 许可证

This project is for educational purposes only.
本项目仅供教育目的使用。

---

## 🙏 Acknowledgments / 致谢

- **Content Source / 内容来源:** EIM Unit 7 Page 58
- **Audio Files / 音频文件:** Extracted from original PPT
- **Design Inspiration / 设计灵感:** Modern educational platforms

---

## 📅 Version History / 版本历史

### Version 1.0.0 (2024-01-11)
- Initial release
  初始版本
- Complete feature set
  完整功能集
- Bilingual support
  双语支持
- Tablet optimization
  平板优化

---

**Built with ❤️ for English Learning**
**用❤️为英语学习而建**