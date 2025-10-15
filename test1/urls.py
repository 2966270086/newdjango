"""
Django URL配置
作者: 岑小刚
创建时间: 2024-12-20
描述: 定义应用的URL路由，包括单页应用、滚动检测、动画演示等功能的路由
"""

from django.urls import path
from . import views


urlpatterns = [
    # 首页
    path("", views.index, name="index"),
    
    # 单页应用程序相关路由
    path("test3/", views.test3, name="test3"),
    path("api/section/<str:section>/", views.test3_section, name="test3_section"),
    
    # 滚动检测演示相关路由
    path("scroll-demo/", views.scroll_demo, name="scroll_demo"),
    path("api/load-posts/", views.load_posts, name="load_posts"),
    
    # CSS动画演示相关路由
    path("animation-demo/", views.animation_demo, name="animation_demo"),
    path("api/animation-info/", views.get_animation_info, name="animation_info"),
    
    # API状态检查
    path("api/status/", views.api_status, name="api_status"),
]