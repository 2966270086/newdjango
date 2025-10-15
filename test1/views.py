"""
Django视图函数
作者: 岑小刚
创建时间: 2024-12-20
描述: 实现各种页面的视图函数，包括单页应用、滚动检测、动画演示等功能
"""

from django.shortcuts import render
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
import json
import time


def index(request):
    """
    首页视图
    作者: 岑小刚
    """
    return render(request, "test1/index.html", {
        "title": "欢迎来到 Test1 首页",
        "subtitle": "使用 Django 模板构建优美的页面",
    })


def test3(request):
    """
    单页应用程序演示页面
    作者: 岑小刚
    创建时间: 2024-12-20
    描述: 展示单页应用程序的实现，包括页面切换和历史API功能
    """
    return render(request, "test1/test3.html", {
        "title": "单页应用程序演示",
        "subtitle": "体验现代Web应用的流畅交互",
        "current_page": "home"
    })


def test3_section(request, section):
    """
    单页应用程序的动态内容加载
    作者: 岑小刚
    创建时间: 2024-12-20
    描述: 为单页应用提供动态内容，支持AJAX请求
    """
    # 定义各个部分的内容
    sections_content = {
        "home": {
            "title": "欢迎来到首页",
            "content": "这里是首页内容，展示了单页应用程序的基本功能。通过JavaScript和History API，我们可以实现无刷新的页面切换。",
            "features": ["无刷新页面切换", "浏览器历史管理", "URL状态同步", "响应式设计"]
        },
        "features": {
            "title": "功能特性",
            "content": "我们的单页应用程序具有以下强大功能：",
            "features": [
                "🚀 快速页面切换 - 无需重新加载页面",
                "📱 响应式设计 - 适配各种设备",
                "🔄 历史管理 - 支持浏览器前进后退",
                "⌨️ 键盘导航 - 支持方向键导航",
                "🎨 平滑动画 - 优雅的过渡效果"
            ]
        },
        "demo": {
            "title": "交互演示",
            "content": "这里展示了一些交互功能的演示：",
            "features": [
                "动态内容加载",
                "实时数据更新",
                "用户交互反馈",
                "状态管理"
            ]
        },
        "about": {
            "title": "关于项目",
            "content": "本项目是一个完整的单页应用程序示例，展示了现代Web开发的最佳实践。",
            "features": [
                "使用Django作为后端框架",
                "原生JavaScript实现前端交互",
                "CSS3动画和过渡效果",
                "响应式设计和移动端适配"
            ]
        }
    }
    
    # 检查请求的部分是否存在
    if section not in sections_content:
        return JsonResponse({"error": "Section not found"}, status=404)
    
    # 模拟网络延迟（可选）
    if request.GET.get('delay'):
        time.sleep(0.5)
    
    return JsonResponse({
        "section": section,
        "data": sections_content[section],
        "timestamp": time.time()
    })


def scroll_demo(request):
    """
    滚动检测演示页面
    作者: 岑小刚
    创建时间: 2024-12-20
    描述: 展示无限滚动和滚动检测功能
    """
    return render(request, "test1/scroll_demo.html", {
        "title": "滚动检测演示",
        "subtitle": "体验无限滚动的魅力",
    })


@csrf_exempt
def load_posts(request):
    """
    加载帖子数据的API接口
    作者: 岑小刚
    创建时间: 2024-12-20
    描述: 为无限滚动功能提供数据支持
    """
    if request.method == 'POST':
        try:
            data = json.loads(request.body)
            start = data.get('start', 0)
            count = data.get('count', 5)
        except:
            start = 0
            count = 5
    else:
        start = int(request.GET.get('start', 0))
        count = int(request.GET.get('count', 5))
    
    # 模拟帖子数据
    posts = []
    topics = [
        "前端开发技术分享", "JavaScript最佳实践", "CSS动画设计技巧",
        "React开发经验", "Vue.js项目实战", "Node.js后端开发",
        "移动端适配方案", "性能优化策略", "用户体验设计",
        "数据可视化实现", "微前端架构", "自动化测试方案"
    ]
    
    contents = [
        "在现代Web开发中，用户体验是至关重要的。通过合理的交互设计和流畅的动画效果，我们可以大大提升用户的使用感受。",
        "无限滚动是一种常见的用户界面模式，它允许用户连续浏览内容而无需手动翻页。这种设计在社交媒体和新闻应用中特别受欢迎。",
        "滚动检测技术可以帮助我们实现许多有趣的功能，比如懒加载图片、动画触发、进度显示等。掌握这些技术对前端开发者来说非常重要。",
        "响应式设计不仅仅是让网站在不同设备上看起来好看，更重要的是确保功能在各种屏幕尺寸下都能正常工作。",
        "性能优化是Web开发中的一个重要话题。通过减少HTTP请求、优化图片、使用CDN等方式，我们可以显著提升网站的加载速度。"
    ]
    
    for i in range(count):
        post_id = start + i + 1
        topic = topics[post_id % len(topics)]
        content = contents[post_id % len(contents)]
        
        posts.append({
            "id": post_id,
            "title": f"{topic} #{post_id}",
            "content": content,
            "author": "岑小刚",
            "likes": (post_id * 7) % 100,
            "comments": (post_id * 3) % 50,
            "timestamp": f"2024-12-{20 - (post_id % 20):02d} {10 + (post_id % 12):02d}:{(post_id * 5) % 60:02d}"
        })
    
    # 模拟网络延迟
    if request.GET.get('delay'):
        time.sleep(0.8)
    
    return JsonResponse({
        "posts": posts,
        "start": start,
        "count": len(posts),
        "has_more": start + count < 100,  # 假设最多100个帖子
        "total": 100
    })


def animation_demo(request):
    """
    CSS动画演示页面
    作者: 岑小刚
    创建时间: 2024-12-20
    描述: 展示各种CSS动画效果和交互功能
    """
    return render(request, "test1/animation_demo.html", {
        "title": "CSS动画演示",
        "subtitle": "探索CSS动画的无限可能",
    })


def get_animation_info(request):
    """
    获取动画信息的API接口
    作者: 岑小刚
    创建时间: 2024-12-20
    描述: 提供动画相关的信息和配置
    """
    animation_info = {
        "animations": [
            {
                "name": "bounce",
                "description": "弹跳动画",
                "duration": "2s",
                "timing": "ease-in-out",
                "iteration": "infinite"
            },
            {
                "name": "rotate",
                "description": "旋转动画",
                "duration": "3s",
                "timing": "linear",
                "iteration": "infinite"
            },
            {
                "name": "pulse",
                "description": "脉冲动画",
                "duration": "2s",
                "timing": "ease-in-out",
                "iteration": "infinite"
            },
            {
                "name": "shake",
                "description": "摇摆动画",
                "duration": "1s",
                "timing": "ease-in-out",
                "iteration": "1"
            },
            {
                "name": "flip",
                "description": "翻转动画",
                "duration": "1.5s",
                "timing": "ease-in-out",
                "iteration": "1"
            }
        ],
        "tips": [
            "使用@keyframes定义动画关键帧",
            "animation-play-state可以控制动画播放状态",
            "transform属性比改变位置属性性能更好",
            "使用will-change提示浏览器优化动画",
            "合理使用animation-fill-mode控制动画结束状态"
        ]
    }
    
    return JsonResponse(animation_info)


def api_status(request):
    """
    API状态检查接口
    作者: 岑小刚
    创建时间: 2024-12-20
    描述: 检查各个功能模块的状态
    """
    return JsonResponse({
        "status": "ok",
        "modules": {
            "single_page_app": "active",
            "scroll_detection": "active",
            "animation_demo": "active"
        },
        "server_time": time.time(),
        "author": "岑小刚",
        "version": "1.0.0"
    })