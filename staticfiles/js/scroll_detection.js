/**
 * 滚动检测和无限滚动JavaScript实现
 * 作者: 岑小刚
 * 创建时间: 2024-12-20
 * 描述: 实现页面滚动检测、无限滚动加载、滚动进度显示等功能
 */

class ScrollDetection {
    constructor() {
        this.isLoading = false;
        this.autoLoadEnabled = true;
        this.postCount = 0;
        this.loadedPosts = [];
        this.scrollThreshold = 50; // 进一步降低阈值以确保触发
        this.maxPosts = 100; // 最大帖子数量限制
        this.observer = null; this.observerInitialized = false; // 初始化observer及标识
        
        this.init();
    }

    /**
     * 初始化滚动检测功能
     */
    init() {
        // 等待DOM加载完成
        const self = this;
document.addEventListener('DOMContentLoaded', () => { const self = this; 
            self.observer = new IntersectionObserver(function(entries) { self.observerInitialized = true; 
              self.observerInitialized = true;
              console.log('Observer initialized, watching elements:', entries.length);
              console.log('滚动事件触发，当前滚动位置:', window.scrollY);
              console.log('当前视口高度:', window.innerHeight, '文档高度:', document.body.offsetHeight);
              entries.forEach((entry) => {
                const postId = entry.target.querySelector('.post-id')?.textContent || '未知';
                console.log('观察到元素:', postId, '可见性:', entry.isIntersecting, '相交比例:', entry.intersectionRatio);
                if (entry.isIntersecting && self.autoLoadEnabled && !self.isLoading) {
              console.log('滚动超出范围，触发加载');

                  console.log('最后一个帖子进入视口（相交比例:', entry.intersectionRatio, '），尝试加载更多');
                  console.log('当前加载状态:', self.isLoading, '自动加载状态:', self.autoLoadEnabled);
                  self.checkAndLoadMore();
                  console.log('触发加载时滚动位置:', window.scrollY);
                } else if (!entry.isIntersecting) {
                  console.log('最后一个帖子离开视口，当前相交比例:', entry.intersectionRatio);
                }
              });
            }, { rootMargin: '500px 0px', threshold: [0.1] });
            self.setupEventListeners(); self.observeLastPost();
            self.loadInitialPosts();
            self.updateScrollInfo();
        });
    }

    /**
     * 设置事件监听器
     */
    setupEventListeners() {

        // 已在DOMContentLoaded中初始化observer

        // 滚动事件监听（保留用于进度更新）
        window.addEventListener('scroll', this.throttle(() => {
            this.updateScrollInfo();
            this.updateScrollProgress();
            this.toggleBackToTopButton();
        }, 100));

        // 窗口大小变化监听
        window.addEventListener('resize', this.throttle(() => {
            this.updateScrollInfo();
        }, 250));

        // 键盘事件监听
        document.addEventListener('keydown', (e) => {
            this.handleKeyboardEvents(e);
        });

        // 触摸事件监听（移动端支持）
        let touchStartY = 0;
        document.addEventListener('touchstart', (e) => {
            touchStartY = e.touches[0].clientY;
        });

        document.addEventListener('touchmove', (e) => {
            const touchY = e.touches[0].clientY;
            const deltaY = touchStartY - touchY;
            
            if (deltaY > 50) { // 向上滑动
                this.checkAndLoadMore();
            console.log('滚动位置：', window.scrollY); // 添加调试日志
            }
        });
    }

    /**
     * 处理滚动事件
     */
    handleScroll() {
        this.updateScrollInfo();
        this.updateScrollProgress();
        this.toggleBackToTopButton();
        
        if (this.autoLoadEnabled) {
            this.checkAndLoadMore();
        }
    }

    /**
     * 检查是否需要加载更多内容
     */
    checkAndLoadMore() {
        if (this.isLoading || this.postCount >= this.maxPosts) {
            return;
        }

        this.loadMorePosts();
        console.log('加载更多帖子');
    }

    /**
     * 更新滚动信息显示
     */
    updateScrollInfo() {
        const scrollY = window.scrollY;
        const windowHeight = window.innerHeight;
        const documentHeight = document.body.offsetHeight;
        const scrollPercent = Math.round((scrollY / (documentHeight - windowHeight)) * 100) || 0;

        // 更新显示元素
        this.updateElement('scrollY', scrollY);
        this.updateElement('pageHeight', documentHeight);
        this.updateElement('windowHeight', windowHeight);
        this.updateElement('scrollPercent', Math.min(scrollPercent, 100));
        this.updateElement('postCount', this.postCount);
        this.updateElement('loadingStatus', this.isLoading ? '加载中...' : '就绪');
    }

    /**
     * 更新滚动进度条
     */
    updateScrollProgress() {
        const scrollY = window.scrollY;
        const windowHeight = window.innerHeight;
        const documentHeight = document.body.offsetHeight;
        const scrollPercent = (scrollY / (documentHeight - windowHeight)) * 100;
        
        const progressBar = document.getElementById('scrollProgress');
        if (progressBar) {
            progressBar.style.width = Math.min(scrollPercent, 100) + '%';
        }
    }

    /**
     * 切换回到顶部按钮显示
     */
    toggleBackToTopButton() {
        const backToTopBtn = document.getElementById('backToTop');
        if (backToTopBtn) {
            if (window.scrollY > 300) {
                backToTopBtn.classList.add('show');
            } else {
                backToTopBtn.classList.remove('show');
            }
        }
    }

    /**
     * 加载初始帖子
     */
    loadInitialPosts() {
        this.loadMorePosts(5); // 初始加载5个帖子
    }

    /**
     * 加载更多帖子
     * @param {number} count - 要加载的帖子数量
     */
    async loadMorePosts(count = 3) {
        if (this.isLoading || this.postCount >= this.maxPosts) {
            return;
        }

        this.isLoading = true;
        this.showLoadingIndicator();

        try {
            // 模拟网络延迟
            await this.delay(800 + Math.random() * 1200);

            const posts = this.generatePosts(count);
            this.renderPosts(posts);
            
            this.postCount += posts.length;
            this.updateScrollInfo();

            // 触发自定义事件
            this.dispatchLoadEvent(posts);

        } catch (error) {
            console.error('加载帖子时出错:', error);
            this.showErrorMessage('加载失败，请稍后重试');
        } finally {
            this.isLoading = false;
            this.hideLoadingIndicator();
        }
    }

    /**
     * 生成模拟帖子数据
     * @param {number} count - 生成数量
     * @returns {Array} 帖子数组
     */
    generatePosts(count) {
        const posts = [];
        const topics = [
            '前端开发技术分享', 'JavaScript最佳实践', 'CSS动画设计技巧',
            'React开发经验', 'Vue.js项目实战', 'Node.js后端开发',
            '移动端适配方案', '性能优化策略', '用户体验设计',
            '数据可视化实现', '微前端架构', '自动化测试方案'
        ];

        const contents = [
            '在现代Web开发中，用户体验是至关重要的。通过合理的交互设计和流畅的动画效果，我们可以大大提升用户的使用感受。',
            '无限滚动是一种常见的用户界面模式，它允许用户连续浏览内容而无需手动翻页。这种设计在社交媒体和新闻应用中特别受欢迎。',
            '滚动检测技术可以帮助我们实现许多有趣的功能，比如懒加载图片、动画触发、进度显示等。掌握这些技术对前端开发者来说非常重要。',
            '响应式设计不仅仅是让网站在不同设备上看起来好看，更重要的是确保功能在各种屏幕尺寸下都能正常工作。',
            '性能优化是Web开发中的一个重要话题。通过减少HTTP请求、优化图片、使用CDN等方式，我们可以显著提升网站的加载速度。'
        ];

        for (let i = 0; i < count; i++) {
            const postId = this.postCount + i + 1;
            const topic = topics[Math.floor(Math.random() * topics.length)];
            const content = contents[Math.floor(Math.random() * contents.length)];
            const timestamp = new Date(Date.now() - Math.random() * 86400000 * 30).toLocaleString();

            posts.push({
                id: postId,
                title: `${topic} #${postId}`,
                content: content,
                timestamp: timestamp,
                author: '岑小刚',
                likes: Math.floor(Math.random() * 100),
                comments: Math.floor(Math.random() * 50)
            });
        }

        return posts;
    }

    /**
     * 渲染帖子到页面
     * @param {Array} posts - 帖子数组
     */
    renderPosts(posts) {
        const container = document.getElementById('postsContainer');
        if (!container) return;

        posts.forEach((post, index) => {
            const postElement = this.createPostElement(post);
            
            // 添加延迟动画效果
            setTimeout(() => {
                container.appendChild(postElement);
                
                // 触发动画
                requestAnimationFrame(() => {
                    postElement.style.opacity = '1';
                    postElement.style.transform = 'translateY(0)';
                });

                // 观察最后一个帖子
                if (index === posts.length - 1) {
                  // 等待DOM更新后再观察
                  requestAnimationFrame(() => {
                    const lastPost = container.lastElementChild;
                    if (lastPost) {
                      if (this.observer) {
                        this.observer.unobserve(lastPost);
                      }
                      if (this.observer) {
                        this.observer.observe(lastPost);
                      }
                      console.log('已观察最后一个帖子:', lastPost);
                      console.log('观察目标ID:', lastPost.querySelector('.post-id').textContent);
                      console.log('观察目标位置:', lastPost.getBoundingClientRect());
                    }
                  });
                }
            }, index * 150);
        });

        this.loadedPosts.push(...posts);
    }

    /**
     * 创建帖子DOM元素
     * @param {Object} post - 帖子数据
     * @returns {HTMLElement} 帖子元素
     */
    createPostElement(post) {
        const postDiv = document.createElement('div');
        postDiv.className = 'post';
        postDiv.style.animationDelay = '0.1s';
        
        postDiv.innerHTML = `
            <h3>${post.title}</h3>
            <p>${post.content}</p>
            <div class="post-meta">
                <div>
                    <span class="post-id">ID: ${post.id}</span>
                    <span style="margin-left: 10px;">👤 ${post.author}</span>
                </div>
                <div>
                    <span>❤️ ${post.likes}</span>
                    <span style="margin-left: 10px;">💬 ${post.comments}</span>
                    <span style="margin-left: 10px;">🕒 ${post.timestamp}</span>
                </div>
            </div>
        `;

        // 添加点击事件
        postDiv.addEventListener('click', () => {
            this.handlePostClick(post);
        });

        return postDiv;
    }

    /**
     * 处理帖子点击事件
     * @param {Object} post - 被点击的帖子
     */
    handlePostClick(post) {
        console.log('点击了帖子:', post);
        
        // 添加点击动画效果
        const postElements = document.querySelectorAll('.post');
        postElements.forEach(el => {
            if (el.querySelector('.post-id').textContent.includes(post.id)) {
                el.style.transform = 'scale(0.98)';
                setTimeout(() => {
                    el.style.transform = 'scale(1)';
                }, 150);
            }
        });
    }

    /**
     * 显示加载指示器
     */
    showLoadingIndicator() {
        const indicator = document.getElementById('loadingIndicator');
        if (indicator) {
            indicator.classList.add('show');
        }
    }

    /**
     * 隐藏加载指示器
     */
    hideLoadingIndicator() {
        const indicator = document.getElementById('loadingIndicator');
        if (indicator) {
            indicator.classList.remove('show');
        }
    }

    /**
     * 显示错误消息
     * @param {string} message - 错误消息
     */
    showErrorMessage(message) {
        const indicator = document.getElementById('loadingIndicator');
        if (indicator) {
            indicator.innerHTML = `<div style="color: #f44336;">❌ ${message}</div>`;
            indicator.classList.add('show');
            
            setTimeout(() => {
                indicator.innerHTML = `
                    <div class="loading-spinner"></div>
                    正在加载更多内容...
                `;
                indicator.classList.remove('show');
            }, 3000);
        }
    }

    /**
     * 处理键盘事件
     * @param {KeyboardEvent} event - 键盘事件
     */
    handleKeyboardEvents(event) {
        switch(event.key) {
            case 'Home':
                event.preventDefault();
                this.scrollToTop();
                break;
            case 'End':
                event.preventDefault();
                this.scrollToBottom();
                break;
            case ' ': // 空格键
                if (event.ctrlKey) {
                    event.preventDefault();
                    this.loadMorePosts();
                }
                break;
        }
    }

    /**
     * 滚动到顶部
     */
    scrollToTop() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }

    /**
     * 滚动到底部
     */
    scrollToBottom() {
        window.scrollTo({
            top: document.body.scrollHeight,
            behavior: 'smooth'
        });
    }

    /**
     * 清空所有帖子
     */
    clearPosts() {
        const container = document.getElementById('postsContainer');
        if (container) {
            // 添加清空动画
            const posts = container.querySelectorAll('.post');
            posts.forEach((post, index) => {
                setTimeout(() => {
                    post.style.opacity = '0';
                    post.style.transform = 'translateX(-100%)';
                    
                    setTimeout(() => {
                        post.remove();
                    }, 300);
                }, index * 50);
            });
            
            // 重置计数器
            setTimeout(() => {
                this.postCount = 0;
                this.loadedPosts = [];
                this.updateScrollInfo();
            }, posts.length * 50 + 300);
        }
    }

    /**
     * 切换自动加载功能
     */
    toggleAutoLoad() {
    this.autoLoadEnabled = !this.autoLoadEnabled;
    const button = document.getElementById('autoLoadText');
    if (button) {
        button.textContent = `🔄 自动加载: ${this.autoLoadEnabled ? '开启' : '关闭'}`;
    }
    
    const controlBtn = button?.closest('.control-btn');
    if (controlBtn) {
        controlBtn.classList.toggle('active', this.autoLoadEnabled);
    }
    
    // 强制更新滚动信息
    this.updateScrollInfo();
}

    /**
     * 触发加载事件
     * @param {Array} posts - 新加载的帖子
     */
    dispatchLoadEvent(posts) {
        const event = new CustomEvent('postsLoaded', {
            detail: {
                posts: posts,
                totalCount: this.postCount,
                timestamp: new Date().toISOString()
            }
        });
        document.dispatchEvent(event);
    }

    /**
     * 更新DOM元素内容
     * @param {string} id - 元素ID
     * @param {string|number} value - 新值
     */
    updateElement(id, value) {
        const element = document.getElementById(id);
        if (element) {
            element.textContent = value;
        }
    }

    /**
     * 延迟函数
     * @param {number} ms - 延迟毫秒数
     * @returns {Promise} Promise对象
     */
    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    /**
     * 节流函数
     * @param {Function} func - 要节流的函数
     * @param {number} limit - 节流间隔
     * @returns {Function} 节流后的函数
     */
    throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }

    /**
     * 获取滚动统计信息
     * @returns {Object} 滚动统计
     */
    getScrollStats() {
        return {
            totalPosts: this.postCount,
            loadedPosts: this.loadedPosts.length,
            isLoading: this.isLoading,
            autoLoadEnabled: this.autoLoadEnabled,
            scrollPosition: window.scrollY,
            scrollPercent: Math.round((window.scrollY / (document.body.offsetHeight - window.innerHeight)) * 100) || 0
        };
    }
}

// 全局函数定义（供HTML调用）
function observeLastPost() {
  if (scrollDetector && scrollDetector.observer) {
    const lastPost = document.querySelector('.post:last-child');
    if (lastPost) {
      scrollDetector.observer.observe(lastPost);
    }
  }
}
let scrollDetector;

/**
 * 切换自动加载
 * 作者: 岑小刚
 */
function toggleAutoLoad() {
    if (scrollDetector) {
        scrollDetector.toggleAutoLoad();
    }
}

/**
 * 手动加载更多帖子
 * 作者: 岑小刚
 */
function loadMorePosts() {
    if (scrollDetector) {
        scrollDetector.loadMorePosts();
    }
}

/**
 * 清空所有帖子
 * 作者: 岑小刚
 */
function clearPosts() {
    if (scrollDetector) {
        scrollDetector.clearPosts();
    }
}

/**
 * 滚动到顶部
 * 作者: 岑小刚
 */
function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// 创建滚动检测实例
document.addEventListener('DOMContentLoaded', function() {
    scrollDetector = new ScrollDetection();
    
    // 绑定回到顶部按钮点击事件
    const backToTopBtn = document.getElementById('backToTop');
    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => scrollDetector.scrollToTop());
    }
    
    // 监听帖子加载事件
    document.addEventListener('postsLoaded', function(event) {
        console.log('新帖子已加载:', event.detail);
    });
    
    // 添加一些额外的交互功能
    console.log('🚀 滚动检测系统已启动');
    console.log('💡 提示: 使用 Ctrl+Space 手动加载更多内容');
    console.log('💡 提示: 使用 Home/End 键快速导航');
});

// 导出类（如果需要在其他脚本中使用）
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ScrollDetection;
}