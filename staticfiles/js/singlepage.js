/**
 * 单页应用程序JavaScript实现
 * 作者: 岑小刚
 * 创建时间: 2024-12-20
 * 描述: 实现单页应用程序的页面切换、历史管理和用户交互功能
 */

class SinglePageApp {
    constructor() {
        this.currentPage = 'home';
        this.pages = ['home', 'features', 'demo', 'about'];
        this.init();
    }

    /**
     * 初始化应用程序
     * 设置事件监听器和初始状态
     */
    init() {
        // 等待DOM加载完成
        document.addEventListener('DOMContentLoaded', () => {
            this.setupEventListeners();
            this.handleInitialLoad();
            this.updateURL();
        });

        // 处理浏览器前进后退
        window.addEventListener('popstate', (event) => {
            this.handlePopState(event);
        });
    }

    /**
     * 设置事件监听器
     */
    setupEventListeners() {
        // 为所有导航按钮添加点击事件
        document.querySelectorAll('.nav-btn').forEach(button => {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                const targetPage = button.dataset.page;
                this.navigateToPage(targetPage);
            });
        });

        // 添加键盘导航支持
        document.addEventListener('keydown', (e) => {
            this.handleKeyboardNavigation(e);
        });
    }

    /**
     * 处理初始页面加载
     */
    handleInitialLoad() {
        // 从URL获取初始页面
        const urlPath = window.location.pathname;
        const pathParts = urlPath.split('/');
        const pageName = pathParts[pathParts.length - 1] || 'home';
        
        if (this.pages.includes(pageName)) {
            this.currentPage = pageName;
        } else {
            this.currentPage = 'home';
        }

        this.showPage(this.currentPage);
    }

    /**
     * 导航到指定页面
     * @param {string} pageName - 目标页面名称
     */
    navigateToPage(pageName) {
        if (!this.pages.includes(pageName) || pageName === this.currentPage) {
            return;
        }

        // 添加页面切换动画
        this.addPageTransition();

        // 更新当前页面
        this.currentPage = pageName;

        // 显示目标页面
        setTimeout(() => {
            this.showPage(pageName);
            this.updateURL();
            this.updateActiveButton();
        }, 150);

        // 添加到浏览器历史
        const newUrl = `test3/${pageName}`;
        history.pushState(
            { page: pageName }, 
            `${this.getPageTitle(pageName)} - 单页应用程序`, 
            newUrl
        );

        // 触发自定义事件
        this.dispatchNavigationEvent(pageName);
    }

    /**
     * 显示指定页面
     * @param {string} pageName - 页面名称
     */
    showPage(pageName) {
        // 隐藏所有页面
        document.querySelectorAll('.page-content').forEach(page => {
            page.classList.remove('active');
        });

        // 显示目标页面
        const targetPage = document.getElementById(pageName);
        if (targetPage) {
            targetPage.classList.add('active');
            
            // 添加进入动画
            targetPage.style.animation = 'none';
            targetPage.offsetHeight; // 触发重排
            targetPage.style.animation = 'fadeIn 0.5s ease-in';
        }

        // 更新页面标题
        document.title = `${this.getPageTitle(pageName)} - 单页应用程序`;
    }

    /**
     * 更新URL显示
     */
    updateURL() {
        const urlDisplay = document.getElementById('current-url');
        if (urlDisplay) {
            urlDisplay.textContent = `test3/${this.currentPage}`;
        }
    }

    /**
     * 更新活动按钮状态
     */
    updateActiveButton() {
        // 移除所有按钮的活动状态
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.classList.remove('active');
        });

        // 为当前页面按钮添加活动状态
        const activeBtn = document.querySelector(`[data-page="${this.currentPage}"]`);
        if (activeBtn) {
            activeBtn.classList.add('active');
        }
    }

    /**
     * 处理浏览器前进后退事件
     * @param {PopStateEvent} event - popstate事件对象
     */
    handlePopState(event) {
        let targetPage = 'home';

        if (event.state && event.state.page) {
            targetPage = event.state.page;
        } else {
            // 从URL解析页面名称
            const urlPath = window.location.pathname;
            const pathParts = urlPath.split('/');
            const pageName = pathParts[pathParts.length - 1];
            
            if (this.pages.includes(pageName)) {
                targetPage = pageName;
            }
        }

        this.currentPage = targetPage;
        this.showPage(targetPage);
        this.updateURL();
        this.updateActiveButton();
    }

    /**
     * 添加页面切换过渡动画
     */
    addPageTransition() {
        const currentPageElement = document.querySelector('.page-content.active');
        if (currentPageElement) {
            currentPageElement.style.opacity = '0.5';
            currentPageElement.style.transform = 'translateY(-10px)';
            
            setTimeout(() => {
                currentPageElement.style.opacity = '';
                currentPageElement.style.transform = '';
            }, 300);
        }
    }

    /**
     * 处理键盘导航
     * @param {KeyboardEvent} event - 键盘事件
     */
    handleKeyboardNavigation(event) {
        const currentIndex = this.pages.indexOf(this.currentPage);
        
        switch(event.key) {
            case 'ArrowLeft':
                event.preventDefault();
                const prevIndex = currentIndex > 0 ? currentIndex - 1 : this.pages.length - 1;
                this.navigateToPage(this.pages[prevIndex]);
                break;
                
            case 'ArrowRight':
                event.preventDefault();
                const nextIndex = currentIndex < this.pages.length - 1 ? currentIndex + 1 : 0;
                this.navigateToPage(this.pages[nextIndex]);
                break;
                
            case 'Home':
                event.preventDefault();
                this.navigateToPage('home');
                break;
        }
    }

    /**
     * 获取页面标题
     * @param {string} pageName - 页面名称
     * @returns {string} 页面标题
     */
    getPageTitle(pageName) {
        const titles = {
            'home': '首页',
            'features': '功能特性',
            'demo': '交互演示',
            'about': '关于项目'
        };
        return titles[pageName] || '首页';
    }

    /**
     * 触发自定义导航事件
     * @param {string} pageName - 页面名称
     */
    dispatchNavigationEvent(pageName) {
        const event = new CustomEvent('pageNavigation', {
            detail: {
                from: this.currentPage,
                to: pageName,
                timestamp: new Date().toISOString()
            }
        });
        document.dispatchEvent(event);
    }

    /**
     * 获取当前页面名称
     * @returns {string} 当前页面名称
     */
    getCurrentPage() {
        return this.currentPage;
    }

    /**
     * 获取所有可用页面
     * @returns {Array} 页面名称数组
     */
    getAvailablePages() {
        return [...this.pages];
    }
}

// 创建应用程序实例
const app = new SinglePageApp();

// 添加一些额外的交互功能
document.addEventListener('DOMContentLoaded', function() {
    
    /**
     * 为演示页面添加动态内容加载效果
     * 作者: 岑小刚
     */
    function simulateDataLoading() {
        const loadingElement = document.querySelector('.loading');
        if (loadingElement) {
            setTimeout(() => {
                loadingElement.innerHTML = `
                    <div style="color: #4CAF50; font-weight: bold;">
                        ✅ 数据加载完成！
                    </div>
                    <p>这里可以显示从服务器获取的动态内容</p>
                `;
            }, 3000);
        }
    }

    // 监听页面导航事件
    document.addEventListener('pageNavigation', function(event) {
        console.log('页面导航:', event.detail);
        
        // 如果导航到演示页面，启动数据加载模拟
        if (event.detail.to === 'demo') {
            setTimeout(simulateDataLoading, 500);
        }
    });

    /**
     * 添加页面访问统计
     * 作者: 岑小刚
     */
    const pageVisits = {};
    
    document.addEventListener('pageNavigation', function(event) {
        const pageName = event.detail.to;
        pageVisits[pageName] = (pageVisits[pageName] || 0) + 1;
        
        // 在控制台显示访问统计
        console.log('页面访问统计:', pageVisits);
    });

    /**
     * 添加平滑滚动效果
     * 作者: 岑小刚
     */
    function addSmoothScrolling() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }

    addSmoothScrolling();

    /**
     * 添加响应式导航菜单
     * 作者: 岑小刚
     */
    function handleResponsiveNavigation() {
        const navButtons = document.querySelector('.nav-buttons');
        
        // 检查屏幕宽度
        function checkScreenSize() {
            if (window.innerWidth < 768) {
                navButtons.style.flexDirection = 'column';
                navButtons.style.gap = '5px';
            } else {
                navButtons.style.flexDirection = 'row';
                navButtons.style.gap = '10px';
            }
        }

        // 初始检查和窗口大小变化监听
        checkScreenSize();
        window.addEventListener('resize', checkScreenSize);
    }

    handleResponsiveNavigation();
});

// 导出应用程序实例（如果需要在其他脚本中使用）
if (typeof module !== 'undefined' && module.exports) {
    module.exports = SinglePageApp;
}