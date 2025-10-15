/**
 * CSS动画效果控制JavaScript
 * 作者: 岑小刚
 * 创建时间: 2024-12-20
 * 描述: 实现CSS动画的控制、交互和动态效果管理
 */

class AnimationController {
    constructor() {
        this.animationSpeed = 'normal'; // normal, fast, slow
        this.isGlobalPaused = false;
        this.animationStates = new Map();
        this.customAnimations = new Map();
        
        this.init();
    }

    /**
     * 初始化动画控制器
     */
    init() {
        document.addEventListener('DOMContentLoaded', () => {
            this.setupAnimationObserver();
            this.initializeAnimationStates();
            this.addGlobalEventListeners();
            console.log('🎨 动画控制器已启动');
        });
    }

    /**
     * 设置动画观察器
     */
    setupAnimationObserver() {
        // 观察动画元素的状态变化
        const animatedElements = document.querySelectorAll('.animated-element');
        
        animatedElements.forEach(element => {
            element.addEventListener('animationstart', (e) => {
                console.log(`动画开始: ${e.animationName} on ${element.id}`);
                this.animationStates.set(element.id, 'running');
            });

            element.addEventListener('animationend', (e) => {
                console.log(`动画结束: ${e.animationName} on ${element.id}`);
                this.animationStates.set(element.id, 'ended');
            });

            element.addEventListener('animationiteration', (e) => {
                console.log(`动画循环: ${e.animationName} on ${element.id}`);
            });
        });
    }

    /**
     * 初始化动画状态
     */
    initializeAnimationStates() {
        const animatedElements = document.querySelectorAll('.animated-element');
        animatedElements.forEach(element => {
            this.animationStates.set(element.id, 'running');
        });
    }

    /**
     * 添加全局事件监听器
     */
    addGlobalEventListeners() {
        // 键盘快捷键
        document.addEventListener('keydown', (e) => {
            this.handleKeyboardShortcuts(e);
        });

        // 鼠标悬停效果
        document.querySelectorAll('.animated-element').forEach(element => {
            element.addEventListener('mouseenter', () => {
                this.addHoverEffect(element);
            });

            element.addEventListener('mouseleave', () => {
                this.removeHoverEffect(element);
            });
        });
    }

    /**
     * 处理键盘快捷键
     * @param {KeyboardEvent} event - 键盘事件
     */
    handleKeyboardShortcuts(event) {
        if (event.ctrlKey) {
            switch(event.key) {
                case 'p':
                    event.preventDefault();
                    this.pauseAllAnimations();
                    break;
                case 'r':
                    event.preventDefault();
                    this.resumeAllAnimations();
                    break;
                case 'q':
                    event.preventDefault();
                    this.resetAllAnimations();
                    break;
                case 's':
                    event.preventDefault();
                    this.toggleAnimationSpeed();
                    break;
            }
        }
    }

    /**
     * 添加悬停效果
     * @param {HTMLElement} element - 目标元素
     */
    addHoverEffect(element) {
        element.style.filter = 'brightness(1.2) saturate(1.3)';
        element.style.transform += ' scale(1.05)';
    }

    /**
     * 移除悬停效果
     * @param {HTMLElement} element - 目标元素
     */
    removeHoverEffect(element) {
        element.style.filter = '';
        element.style.transform = element.style.transform.replace(' scale(1.05)', '');
    }

    /**
     * 切换动画播放状态
     * @param {string} elementId - 元素ID
     */
    toggleAnimation(elementId) {
        const element = document.getElementById(elementId);
        if (!element) return;

        const currentState = this.animationStates.get(elementId);
        
        if (currentState === 'paused' || element.classList.contains('paused')) {
            element.classList.remove('paused');
            element.style.animationPlayState = 'running';
            this.animationStates.set(elementId, 'running');
            console.log(`恢复动画: ${elementId}`);
        } else {
            element.classList.add('paused');
            element.style.animationPlayState = 'paused';
            this.animationStates.set(elementId, 'paused');
            console.log(`暂停动画: ${elementId}`);
        }
    }

    /**
     * 重启动画
     * @param {string} elementId - 元素ID
     * @param {string} animationClass - 动画类名
     */
    restartAnimation(elementId, animationClass) {
        const element = document.getElementById(elementId);
        if (!element) return;

        // 移除动画类
        element.classList.remove(`${animationClass}-element`);
        element.classList.remove('paused');
        
        // 强制重排
        element.offsetHeight;
        
        // 重新添加动画类
        element.classList.add(`${animationClass}-element`);
        this.animationStates.set(elementId, 'running');
        
        console.log(`重启动画: ${elementId} - ${animationClass}`);
    }

    /**
     * 暂停所有动画
     */
    pauseAllAnimations() {
        const animatedElements = document.querySelectorAll('.animated-element');
        animatedElements.forEach(element => {
            element.style.animationPlayState = 'paused';
            element.classList.add('paused');
            this.animationStates.set(element.id, 'paused');
        });
        
        this.isGlobalPaused = true;
        console.log('⏸️ 所有动画已暂停');
    }

    /**
     * 恢复所有动画
     */
    resumeAllAnimations() {
        const animatedElements = document.querySelectorAll('.animated-element');
        animatedElements.forEach(element => {
            element.style.animationPlayState = 'running';
            element.classList.remove('paused');
            this.animationStates.set(element.id, 'running');
        });
        
        this.isGlobalPaused = false;
        console.log('▶️ 所有动画已恢复');
    }

    /**
     * 重置所有动画
     */
    resetAllAnimations() {
        const animatedElements = document.querySelectorAll('.animated-element');
        animatedElements.forEach(element => {
            // 移除所有动画类
            const animationClasses = ['bounce-element', 'rotate-element', 'pulse-element', 
                                    'gradient-element', 'path-element', 'paused'];
            animationClasses.forEach(cls => element.classList.remove(cls));
            
            // 清除内联样式
            element.style.animation = '';
            element.style.animationPlayState = '';
            
            // 强制重排
            element.offsetHeight;
            
            // 重新添加对应的动画类
            if (element.id === 'bounceElement') element.classList.add('bounce-element');
            if (element.id === 'rotateElement') element.classList.add('rotate-element');
            if (element.id === 'pulseElement') element.classList.add('pulse-element');
            if (element.id === 'gradientElement') element.classList.add('gradient-element');
            if (element.id === 'pathElement') element.classList.add('path-element');
            
            this.animationStates.set(element.id, 'running');
        });
        
        console.log('🔄 所有动画已重置');
    }

    /**
     * 切换动画速度
     */
    toggleAnimationSpeed() {
        const speeds = ['normal', 'fast', 'slow'];
        const currentIndex = speeds.indexOf(this.animationSpeed);
        this.animationSpeed = speeds[(currentIndex + 1) % speeds.length];
        
        const speedMultipliers = {
            'normal': 1,
            'fast': 0.5,
            'slow': 2
        };
        
        const multiplier = speedMultipliers[this.animationSpeed];
        
        // 应用速度到所有动画元素
        document.querySelectorAll('.animated-element').forEach(element => {
            const computedStyle = window.getComputedStyle(element);
            const duration = computedStyle.animationDuration;
            
            if (duration && duration !== 'none') {
                const numericDuration = parseFloat(duration);
                const newDuration = numericDuration * multiplier;
                element.style.animationDuration = `${newDuration}s`;
            }
        });
        
        console.log(`⚡ 动画速度已切换为: ${this.animationSpeed}`);
    }

    /**
     * 获取动画状态
     * @param {string} elementId - 元素ID
     * @returns {string} 动画状态
     */
    getAnimationState(elementId) {
        return this.animationStates.get(elementId) || 'unknown';
    }

    /**
     * 创建自定义动画
     * @param {string} name - 动画名称
     * @param {Object} keyframes - 关键帧定义
     * @param {Object} options - 动画选项
     */
    createCustomAnimation(name, keyframes, options = {}) {
        const style = document.createElement('style');
        let keyframeCSS = `@keyframes ${name} {`;
        
        Object.entries(keyframes).forEach(([percentage, styles]) => {
            keyframeCSS += `${percentage} {`;
            Object.entries(styles).forEach(([property, value]) => {
                keyframeCSS += `${property}: ${value};`;
            });
            keyframeCSS += '}';
        });
        
        keyframeCSS += '}';
        style.textContent = keyframeCSS;
        document.head.appendChild(style);
        
        this.customAnimations.set(name, { keyframes, options, style });
        console.log(`✨ 自定义动画已创建: ${name}`);
    }

    /**
     * 应用自定义动画
     * @param {string} elementId - 元素ID
     * @param {string} animationName - 动画名称
     * @param {Object} options - 动画选项
     */
    applyCustomAnimation(elementId, animationName, options = {}) {
        const element = document.getElementById(elementId);
        if (!element) return;

        const duration = options.duration || '1s';
        const timing = options.timing || 'ease';
        const iteration = options.iteration || '1';
        const direction = options.direction || 'normal';
        const fillMode = options.fillMode || 'none';

        element.style.animation = `${animationName} ${duration} ${timing} ${iteration} ${direction} ${fillMode}`;
        
        console.log(`🎭 应用自定义动画: ${animationName} 到 ${elementId}`);
    }
}

// 创建全局动画控制器实例
const animationController = new AnimationController();

/**
 * 全局动画控制函数
 * 作者: 岑小刚
 */

/**
 * 切换动画播放状态
 * @param {string} elementId - 元素ID
 */
function toggleAnimation(elementId) {
    animationController.toggleAnimation(elementId);
}

/**
 * 重启动画
 * @param {string} elementId - 元素ID
 * @param {string} animationClass - 动画类名
 */
function restartAnimation(elementId, animationClass) {
    animationController.restartAnimation(elementId, animationClass);
}

/**
 * 暂停所有动画
 */
function pauseAllAnimations() {
    animationController.pauseAllAnimations();
}

/**
 * 恢复所有动画
 */
function resumeAllAnimations() {
    animationController.resumeAllAnimations();
}

/**
 * 重置所有动画
 */
function resetAllAnimations() {
    animationController.resetAllAnimations();
}

/**
 * 切换动画速度
 */
function toggleAnimationSpeed() {
    animationController.toggleAnimationSpeed();
}

/**
 * 特定动画控制函数
 * 作者: 岑小刚
 */

/**
 * 改变旋转速度
 * @param {string} elementId - 元素ID
 */
function changeRotationSpeed(elementId) {
    const element = document.getElementById(elementId);
    if (!element) return;

    const speeds = ['1s', '2s', '3s', '0.5s'];
    const currentDuration = element.style.animationDuration || '3s';
    const currentIndex = speeds.indexOf(currentDuration);
    const newSpeed = speeds[(currentIndex + 1) % speeds.length];
    
    element.style.animationDuration = newSpeed;
    console.log(`🌀 旋转速度已改变为: ${newSpeed}`);
}

/**
 * 改变脉冲颜色
 * @param {string} elementId - 元素ID
 */
function changePulseColor(elementId) {
    const element = document.getElementById(elementId);
    if (!element) return;

    const colors = [
        'linear-gradient(45deg, #667eea, #764ba2)',
        'linear-gradient(45deg, #f093fb, #f5576c)',
        'linear-gradient(45deg, #4facfe, #00f2fe)',
        'linear-gradient(45deg, #43e97b, #38f9d7)',
        'linear-gradient(45deg, #fa709a, #fee140)'
    ];
    
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    element.style.background = randomColor;
    console.log(`💓 脉冲颜色已改变`);
}

/**
 * 触发摇摆动画
 * @param {HTMLElement} element - 目标元素
 */
function triggerShake(element) {
    element.classList.remove('shake-element');
    element.offsetHeight; // 强制重排
    element.classList.add('shake-element');
    
    setTimeout(() => {
        element.classList.remove('shake-element');
    }, 1000);
    
    console.log(`📳 触发摇摆动画`);
}

/**
 * 自定义摇摆动画
 */
function triggerCustomShake() {
    const element = document.getElementById('shakeElement');
    if (!element) return;

    // 创建自定义摇摆动画
    animationController.createCustomAnimation('customShake', {
        '0%, 100%': { transform: 'translateX(0) rotate(0deg)' },
        '10%, 30%, 50%, 70%, 90%': { transform: 'translateX(-15px) rotate(-2deg)' },
        '20%, 40%, 60%, 80%': { transform: 'translateX(15px) rotate(2deg)' }
    });

    animationController.applyCustomAnimation('shakeElement', 'customShake', {
        duration: '0.8s',
        timing: 'ease-in-out'
    });
}

/**
 * 触发翻转动画
 * @param {HTMLElement} element - 目标元素
 */
function triggerFlip(element) {
    element.classList.remove('flip-element');
    element.offsetHeight; // 强制重排
    element.classList.add('flip-element');
    
    setTimeout(() => {
        element.classList.remove('flip-element');
    }, 1500);
    
    console.log(`🔄 触发翻转动画`);
}

/**
 * X轴翻转动画
 */
function triggerFlipX() {
    const element = document.getElementById('flipElement');
    if (!element) return;

    // 创建X轴翻转动画
    animationController.createCustomAnimation('flipX', {
        '0%': { transform: 'perspective(400px) rotateX(0deg)' },
        '40%': { transform: 'perspective(400px) rotateX(170deg)' },
        '50%': { transform: 'perspective(400px) rotateX(190deg) scale(1.02)' },
        '80%': { transform: 'perspective(400px) rotateX(360deg) scale(0.95)' },
        '100%': { transform: 'perspective(400px) rotateX(360deg) scale(1)' }
    });

    animationController.applyCustomAnimation('flipElement', 'flipX', {
        duration: '1.5s',
        timing: 'ease-in-out'
    });
}

/**
 * 改变渐变速度
 */
function changeGradientSpeed() {
    const element = document.getElementById('gradientElement');
    if (!element) return;

    const speeds = ['2s', '4s', '6s', '1s'];
    const currentDuration = element.style.animationDuration || '4s';
    const currentIndex = speeds.indexOf(currentDuration);
    const newSpeed = speeds[(currentIndex + 1) % speeds.length];
    
    element.style.animationDuration = newSpeed;
    console.log(`🌈 渐变速度已改变为: ${newSpeed}`);
}

/**
 * 触发弹性动画
 * @param {HTMLElement} element - 目标元素
 */
function triggerElastic(element) {
    element.classList.remove('elastic-element');
    element.offsetHeight; // 强制重排
    element.classList.add('elastic-element');
    
    setTimeout(() => {
        element.classList.remove('elastic-element');
    }, 1500);
    
    console.log(`🎯 触发弹性动画`);
}

/**
 * 弹跳缩放动画
 */
function triggerBounceScale() {
    const element = document.getElementById('elasticElement');
    if (!element) return;

    // 创建弹跳缩放动画
    animationController.createCustomAnimation('bounceScale', {
        '0%': { transform: 'scale(1)' },
        '20%': { transform: 'scale(1.3)' },
        '40%': { transform: 'scale(0.8)' },
        '60%': { transform: 'scale(1.2)' },
        '80%': { transform: 'scale(0.9)' },
        '100%': { transform: 'scale(1)' }
    });

    animationController.applyCustomAnimation('elasticElement', 'bounceScale', {
        duration: '1s',
        timing: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)'
    });
}

/**
 * 改变路径方向
 */
function changePathDirection() {
    const element = document.getElementById('pathElement');
    if (!element) return;

    // 创建反向路径动画
    animationController.createCustomAnimation('movePathReverse', {
        '0%': { transform: 'translate(0, 0)' },
        '25%': { transform: 'translate(0, 40px)' },
        '50%': { transform: 'translate(140px, 40px)' },
        '75%': { transform: 'translate(140px, 0)' },
        '100%': { transform: 'translate(0, 0)' }
    });

    const isReverse = element.style.animationName === 'movePathReverse';
    const newAnimation = isReverse ? 'movePath' : 'movePathReverse';
    
    element.style.animationName = newAnimation;
    console.log(`🛤️ 路径方向已改变: ${newAnimation}`);
}

/**
 * 重启打字机效果
 */
function restartTypewriter() {
    const element = document.getElementById('typewriterText');
    if (!element) return;

    element.classList.remove('typewriter');
    element.offsetHeight; // 强制重排
    element.classList.add('typewriter');
    
    console.log(`✍️ 重启打字机效果`);
}

/**
 * 改变打字机文字
 */
function changeTypewriterText() {
    const element = document.getElementById('typewriterText');
    if (!element) return;

    const texts = [
        'Hello, CSS Animation!',
        '欢迎来到动画世界！',
        'CSS is Amazing!',
        '创造无限可能！',
        'Animation Magic!'
    ];
    
    const currentText = element.textContent;
    const currentIndex = texts.indexOf(currentText);
    const newText = texts[(currentIndex + 1) % texts.length];
    
    element.textContent = newText;
    element.classList.remove('typewriter');
    element.offsetHeight; // 强制重排
    element.classList.add('typewriter');
    
    console.log(`✍️ 文字已改变为: ${newText}`);
}

/**
 * 切换元素可见性
 */
function toggleVisibility() {
    const element = document.getElementById('hideShowElement');
    if (!element) return;

    const isHidden = element.classList.contains('hide-element');
    
    if (isHidden) {
        element.classList.remove('hide-element');
        element.classList.add('show-element');
        console.log(`👻 显示元素`);
    } else {
        element.classList.remove('show-element');
        element.classList.add('hide-element');
        console.log(`👻 隐藏元素`);
    }
}

/**
 * 淡入淡出切换
 */
function fadeToggle() {
    const element = document.getElementById('hideShowElement');
    if (!element) return;

    // 创建淡入淡出动画
    animationController.createCustomAnimation('fadeOut', {
        '0%': { opacity: '1', transform: 'scale(1)' },
        '100%': { opacity: '0', transform: 'scale(0.8)' }
    });

    animationController.createCustomAnimation('fadeIn', {
        '0%': { opacity: '0', transform: 'scale(0.8)' },
        '100%': { opacity: '1', transform: 'scale(1)' }
    });

    const currentOpacity = window.getComputedStyle(element).opacity;
    const animationName = currentOpacity === '0' ? 'fadeIn' : 'fadeOut';
    
    animationController.applyCustomAnimation('hideShowElement', animationName, {
        duration: '0.5s',
        timing: 'ease-in-out',
        fillMode: 'forwards'
    });
    
    console.log(`👻 淡入淡出: ${animationName}`);
}

// 页面加载完成后的初始化
document.addEventListener('DOMContentLoaded', function() {
    console.log('🎨 CSS动画演示页面已加载');
    console.log('💡 快捷键提示:');
    console.log('   Ctrl+P: 暂停所有动画');
    console.log('   Ctrl+R: 恢复所有动画');
    console.log('   Ctrl+Q: 重置所有动画');
    console.log('   Ctrl+S: 切换动画速度');
    
    // 为动画卡片添加延迟进入效果
    const cards = document.querySelectorAll('.animation-card');
    cards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
    });
});

// 导出动画控制器（如果需要在其他脚本中使用）
if (typeof module !== 'undefined' && module.exports) {
    module.exports = AnimationController;
}