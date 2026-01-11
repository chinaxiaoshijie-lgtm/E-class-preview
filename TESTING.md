# Local Testing Guide / 本地测试指南

This guide helps you set up and test the Tuvalu Interactive Preview platform locally.
本指南帮助您在本地设置和测试图瓦卢互动预习平台。

---

## 🚀 Quick Start / 快速开始

### Step 1: Verify Files / 验证文件

Ensure you have the following files and folders:
确保您有以下文件和文件夹：

```
tuvalu-lesson/
├── index.html                    ✓ Required
├── css/                          ✓ Required
│   ├── style.css
│   ├── responsive.css
│   └── animations.css
├── js/                           ✓ Required
│   ├── main.js
│   ├── login.js
│   ├── audio.js
│   ├── reading.js
│   ├── quiz.js
│   ├── data-management.js
│   ├── i18n.js
│   └── utils.js
├── data/                         ✓ Required
│   ├── data.js
│   ├── course-content.js
│   ├── mindmap.js
│   ├── quiz.js
│   └── i18n.js
├── audio/                        ✓ Required
│   ├── media1.m4a
│   ├── media2.m4a
│   ├── media3.m4a
│   ├── media4.m4a
│   └── media5.mp3
└── README.md                     ✓ Documentation
```

### Step 2: Choose a Server / 选择服务器

#### Option A: Python HTTP Server (Recommended for Windows) / Python HTTP服务器（Windows推荐）

**Check if Python is installed:**
**检查是否安装Python：**
```bash
python --version
# or / 或者
python3 --version
```

**If not installed:**
**如果未安装：**
- Download from: https://www.python.org/downloads/
- 下载地址：https://www.python.org/downloads/
- Install with "Add Python to PATH" checked
- 安装时勾选"Add Python to PATH"

**Start server:**
**启动服务器：**
```bash
# Navigate to project directory / 进入项目目录
cd "D:\项目\深外英语课件\预习"

# Start HTTP server on port 8000 / 在端口8000启动HTTP服务器
python -m http.server 8000

# Or use Python 3 / 或使用Python 3
python3 -m http.server 8000
```

#### Option B: Node.js HTTP Server / Node.js HTTP服务器

**Install Node.js:**
**安装Node.js：**
- Download from: https://nodejs.org/
- 下载地址：https://nodejs.org/

**Install http-server:**
**安装http-server：**
```bash
npm install -g http-server
```

**Start server:**
**启动服务器：**
```bash
cd "D:\项目\深外英语课件\预习"
http-server -p 8000
```

#### Option C: VS Code Live Server (Easiest for Development) / VS Code Live Server（开发最简单）

1. Install VS Code
   安装VS Code：https://code.visualstudio.com/

2. Install "Live Server" extension
   安装"Live Server"扩展
   - Open VS Code
   打开VS Code
   - Click Extensions icon (Ctrl+Shift+X)
   点击扩展图标（Ctrl+Shift+X）
   - Search for "Live Server"
   搜索"Live Server"
   - Click "Install"
   点击"Install"

3. Open Project
   打开项目：
   - File → Open Folder
   文件 → 打开文件夹
   - Select: D:\项目\深外英语课件\预习
   选择：D:\项目\深外英语课件\预习

4. Start Live Server
   启动Live Server：
   - Right-click on `index.html`
   右键点击`index.html`
   - Select "Open with Live Server"
   选择"Open with Live Server"

#### Option D: Simple Python One-Liner / 简单的Python一行命令

```bash
cd "D:\项目\深外英语课件\预习" && python -m http.server
```

### Step 3: Open in Browser / 在浏览器中打开

Once the server is running, open your browser and navigate to:
服务器运行后，打开浏览器并访问：

**URL:** http://localhost:8000

Or if using a different port:
如果使用不同的端口：
- Port 8080: http://localhost:8080
- Port 3000: http://localhost:3000

---

## 🧪 Testing Checklist / 测试清单

### 1. Basic Functionality / 基本功能

- [ ] **Login Test / 登录测试**
  - [ ] Valid student ID (e.g., 12345678)
    有效学号（例如：12345678）
  - [ ] Invalid student ID (e.g., abc123)
    无效学号（例如：abc123）
  - [ ] Empty input
    空输入
  - [ ] Verify error messages display correctly
    验证错误消息正确显示

- [ ] **Navigation Test / 导航测试**
  - [ ] Click all 6 navigation tabs
    点击所有6个导航标签
  - [ ] Verify modules switch correctly
    验证模块正确切换
  - [ ] Test keyboard shortcuts (1-6)
    测试键盘快捷键（1-6）
  - [ ] Test URL hash navigation (#reading, #quiz, etc.)
    测试URL哈希导航（#reading, #quiz等）

- [ ] **Language Switch Test / 语言切换测试**
  - [ ] Toggle between EN and 中文
    在EN和中文之间切换
  - [ ] Verify all text updates correctly
    验证所有文本正确更新
  - [ ] Test in different modules
    在不同模块中测试

### 2. Audio Module Testing / 音频模块测试

- [ ] **AI Audio Briefing / AI音频播报**
  - [ ] Play button works
    播放按钮工作
  - [ ] Pause button works
    暂停按钮工作
  - [ ] Progress bar updates and can be dragged
    进度条更新并可拖动
  - [ ] Time display is accurate
    时间显示准确
  - [ ] Speed controls work (0.5x, 1x, 1.25x, 1.5x)
    速度控制工作（0.5x, 1x, 1.25x, 1.5x）
  - [ ] Translation toggle works
    翻译切换工作
  - [ ] Subtitles sync with audio
    字幕与音频同步
  - [ ] Speaker indicators change
    说话者指示器变化
  - [ ] Audio ends correctly
    音频正确结束

- [ ] **Listening Practice / 听力练习**
  - [ ] All 4 mini audio players work
    所有4个迷你音频播放器工作
  - [ ] Play/Pause buttons function correctly
    播放/暂停按钮正确工作
  - [ ] Only one audio plays at a time
    一次只播放一个音频
  - [ ] Fill-in-the-blank answers can be entered
    可以输入填空题答案
  - [ ] Multiple choice answers can be selected
    可以选择多选题答案

### 3. Reading Module Testing / 阅读模块测试

- [ ] **Adaptive Reading / 自适应阅读**
  - [ ] Basic level loads correctly
    基础版正确加载
  - [ ] Advanced level loads correctly
    进阶版正确加载
  - [ ] Difficulty toggle works
    难度切换工作
  - [ ] Vocabulary words are highlighted
    词汇被高亮
  - [ ] Click on vocabulary shows definition
    点击词汇显示定义
  - [ ] All paragraphs display correctly
    所有段落正确显示

- [ ] **Mind Map / 思维导图**
  - [ ] All nodes display correctly
    所有节点正确显示
  - [ ] Nodes expand/collapse on click
    节点在点击时展开/收起
  - [ ] Bilingual content displays
    双语内容显示
  - [ ] Animations work smoothly
    动画平滑工作

### 4. Quiz Module Testing / 测验模块测试

- [ ] **Quiz Functionality / 测验功能**
  - [ ] All questions load correctly
    所有问题正确加载
  - [ ] Multiple choice answers selectable
    多选题答案可选
  - [ ] Fill-in-the-blank answers inputtable
    填空题答案可输入
  - [ ] Submit button works
    提交按钮工作
  - [ ] Score calculated correctly
    分数计算正确
  - [ ] Correct/Incorrect indicators show
    正确/错误指示器显示
  - [ ] Explanations display
    解释显示
  - [ ] Retry button works
    重试按钮工作

### 5. Discussion Module Testing / 讨论模块测试

- [ ] **Discussion Functionality / 讨论功能**
  - [ ] Options can be selected
    选项可选择
  - [ ] Text area accepts input
    文本区域接受输入
  - [ ] Character count updates
    字数统计更新
  - [ ] Submit button works
    提交按钮工作
  - [ ] History displays correctly
    历史正确显示
  - [ ] Character limit enforced (500)
    字数限制执行（500）

### 6. Data Management Testing / 数据管理测试

- [ ] **Progress Tracking / 进度追踪**
  - [ ] Progress saves after completing modules
    完成模块后进度保存
  - [ ] Progress bar updates correctly
    进度条正确更新
  - [ ] Module completion indicators show
    模块完成指示器显示

- [ ] **Data Export / 数据导出**
  - [ ] Export button works
    导出按钮工作
  - [ ] JSON file downloads correctly
    JSON文件正确下载
  - [ ] Data includes all expected fields
    数据包含所有预期字段
  - [ ] File can be opened and read
    文件可以打开和阅读

### 7. Responsive Design Testing / 响应式设计测试

- [ ] **Desktop (1200px+)**
  - [ ] Layout displays correctly
    布局正确显示
  - [ ] Navigation works
    导航工作
  - [ ] All modules accessible
    所有模块可访问

- [ ] **Tablet Landscape (1024px - 768px)**
  - [ ] Layout optimized for tablet
    布局为平板优化
  - [ ] Touch targets are adequate size
    触摸目标大小合适
  - [ ] All features work
    所有功能工作

- [ ] **Tablet Portrait (768px - 480px)**
  - [ ] Layout adapts correctly
    布局正确适应
  - [ ] Navigation scrolls horizontally
    导航水平滚动
  - [ ] Audio controls are touch-friendly
    音频控件触摸友好

- [ ] **Mobile (<480px)**
  - [ ] Layout works on small screens
    布局在小屏幕上工作
  - [ ] All features still accessible
    所有功能仍可访问
  - [ ] Performance is acceptable
    性能可接受

### 8. Cross-Browser Testing / 跨浏览器测试

- [ ] **Google Chrome (latest)**
  - [ ] All features work correctly
    所有功能正确工作
  - [ ] Audio plays smoothly
    音频平滑播放
  - [ ] Animations display correctly
    动画正确显示

- [ ] **Safari (latest)**
  - [ ] All features work correctly
    所有功能正确工作
  - [ ] Audio plays smoothly
    音频平滑播放
  - [ ] iOS-specific issues (if testing on iPad)
    iOS特定问题（如果在iPad上测试）

- [ ] **Firefox (latest)**
  - [ ] All features work correctly
    所有功能正确工作
  - [ ] Audio plays smoothly
    音频平滑播放

- [ ] **Microsoft Edge (latest)**
  - [ ] All features work correctly
    所有功能正确工作

### 9. Device Testing / 设备测试

- [ ] **Desktop Computer / 台式电脑**
  - [ ] Keyboard navigation works
    键盘导航工作
  - [ ] Mouse interaction works
    鼠标交互工作

- [ ] **Tablet (iPad/Android)**
  - [ ] Touch interaction works
    触摸交互工作
  - [ ] On-screen keyboard works
    屏幕键盘工作
  - [ ] External keyboard works
    外接键盘工作
  - [ ] Audio plays correctly
    音频正确播放

- [ ] **Smartphone (if applicable)**
  - [ ] Touch interaction works
    触摸交互工作
  - [ ] Portrait and landscape modes
    竖屏和横屏模式

### 10. Performance Testing / 性能测试

- [ ] **Load Time / 加载时间**
  - [ ] Initial page load < 3 seconds
    初始页面加载 < 3秒
  - [ ] Audio files load reasonably
    音频文件加载合理
  - [ ] No significant lag
    无明显延迟

- [ ] **Memory Usage / 内存使用**
  - [ ] No memory leaks
    无内存泄漏
  - [ ] Performance remains stable over time
    性能随时间保持稳定

---

## 🔍 Debug Testing / 调试测试

### Browser Console Testing / 浏览器控制台测试

1. Open browser console (F12 or Ctrl+Shift+J)
   打开浏览器控制台（F12或Ctrl+Shift+J）

2. Check for errors
   检查错误：
   ```javascript
   // Should see: "Tuvalu Learning Platform initialized"
   // 应该看到："Tuvalu Learning Platform initialized"
   ```

3. Test debug functions
   测试调试功能：
   ```javascript
   // Get student ID
   window.debug.getStudentId()

   // Get progress
   window.debug.getProgress()

   // Get statistics
   window.debug.getStats()

   // Switch language
   window.debug.setLanguage('zh')

   // Switch module
   window.debug.switchModule('quiz')
   ```

### Network Testing / 网络测试

1. Open Developer Tools (F12)
   打开开发者工具（F12）

2. Go to Network tab
   进入Network标签

3. Reload page
   重新加载页面

4. Verify:
   验证：
   - [ ] All audio files load successfully
     所有音频文件成功加载
   - [ ] No 404 errors
     无404错误
   - [ ] No network timeouts
     无网络超时

### Offline Testing / 离线测试

1. Load the application once online
   在线时加载应用一次

2. Disconnect internet
   断开网络

3. Test:
   测试：
   - [ ] Application still works (cached)
     应用仍然工作（已缓存）
   - [ ] Local storage works
     本地存储工作
   - [ ] Appropriate offline message appears
     出现适当的离线消息

---

## 📊 Test Results Recording / 测试结果记录

### Test Summary / 测试摘要

**Tester Name / 测试者姓名:** ________________
**Date / 日期:** ________________
**Browser / 浏览器:** ________________
**Device / 设备:** ________________
**OS / 操作系统:** ________________

### Module Test Results / 模块测试结果

| Module | Status | Notes |
|--------|--------|-------|
| Login / 登录 | ☐ Pass / ☐ Fail | |
| Navigation / 导航 | ☐ Pass / ☐ Fail | |
| Language Switch / 语言切换 | ☐ Pass / ☐ Fail | |
| Audio Briefing / 音频播报 | ☐ Pass / ☐ Fail | |
| Listening / 听力 | ☐ Pass / ☐ Fail | |
| Reading / 阅读 | ☐ Pass / ☐ Fail | |
| Mind Map / 思维导图 | ☐ Pass / ☐ Fail | |
| Quiz / 测验 | ☐ Pass / ☐ Fail | |
| Discussion / 讨论 | ☐ Pass / ☐ Fail | |
| Data Export / 数据导出 | ☐ Pass / ☐ Fail | |

### Browser Compatibility / 浏览器兼容性

| Browser | Status | Issues Found |
|---------|--------|-------------|
| Chrome | ☐ Pass / ☐ Fail | |
| Safari | ☐ Pass / ☐ Fail | |
| Firefox | ☐ Pass / ☐ Fail | |
| Edge | ☐ Pass / ☐ Fail | |

### Device Compatibility / 设备兼容性

| Device Type | Status | Notes |
|------------|--------|-------|
| Desktop | ☐ Pass / ☐ Fail | |
| Tablet Landscape | ☐ Pass / ☐ Fail | |
| Tablet Portrait | ☐ Pass / ☐ Fail | |
| Mobile | ☐ Pass / ☐ Fail | |

### Performance / 性能

| Metric | Result | Target |
|--------|--------|--------|
| Page Load Time | ________ ms | < 3000 ms |
| First Audio Load | ________ ms | < 5000 ms |
| Quiz Response Time | ________ ms | < 100 ms |

### Known Issues / 已知问题

1. ________________________________________________
2. ________________________________________________
3. ________________________________________________

### Recommendations / 建议

1. ________________________________________________
2. ________________________________________________
3. ________________________________________________

---

## 🐛 Bug Report Template / 错误报告模板

If you find a bug, please report it with this template:
如果您发现错误，请使用此模板报告：

```
**Bug Title / 错误标题:**

**Description / 描述:**
What happened? / 发生了什么？
What did you expect to happen? / 您期望发生什么？

**Steps to Reproduce / 复现步骤:**
1.
2.
3.

**Environment / 环境:**
- Browser / 浏览器:
- OS / 操作系统:
- Device / 设备:
- Student ID (if applicable) / 学号（如果适用）:

**Screenshots / 截图:**
(Attach if applicable / 如果适用，请附上）

**Console Errors / 控制台错误:**
(Paste from browser console / 从浏览器控制台粘贴）
```

---

## ✅ Test Completion Checklist / 测试完成清单

Before deploying to production, ensure:
部署到生产环境之前，确保：

- [ ] All tests completed successfully
  所有测试成功完成
- [ ] No critical bugs found
  未发现严重错误
- [ ] All known issues documented
  所有已知问题已记录
- [ ] Performance meets targets
  性能达到目标
- [ ] All documentation updated
  所有文档已更新
- [ ] Data export verified
  数据导出已验证
- [ ] Cross-browser testing completed
  跨浏览器测试已完成
- [ ] Device testing completed
  设备测试已完成

---

## 📞 Support During Testing / 测试期间支持

If you encounter issues during testing:
如果您在测试期间遇到问题：

1. Check the Troubleshooting section in README.md
   查看README.md中的故障排除部分

2. Review browser console for errors
   查看浏览器控制台错误

3. Use debug functions to diagnose
   使用调试功能诊断

4. Contact technical support
   联系技术支持

---

**Happy Testing! / 祝测试顺利！**