from django.urls import path, include
from rest_framework.routers import DefaultRouter
from . import views
from expenses.auth_views import register, login, logout

router = DefaultRouter()
router.register(r'expenses', views.ExpenseViewSet, basename='expense')
router.register(r'categories', views.CategoryViewSet, basename='category')

urlpatterns = [
    path('', include(router.urls)),
    path('auth/register/', register),
    path('auth/login/', login),
    path('auth/logout/', logout),
]
