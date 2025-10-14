from django.shortcuts import render


def index(request):
    return render(request, "test1/index.html", {
        "title": "欢迎来到 Test1 首页",
        "subtitle": "使用 Django 模板构建优美的页面",
    })