# tweets/urls.py
from django.urls import path
from django.contrib.auth import views as auth_views
from . import views

app_name = 'tweets'

urlpatterns = [
    path('', views.home, name='home'),
    path('register/', views.register, name='register'),
    path('login/', auth_views.LoginView.as_view(template_name='tweets/login.html'), name='login'),
    path('logout/', views.logout_view, name='logout'),

    path('profile/<str:username>/', views.profile, name='profile'),
    path('profile-edit/', views.profile_edit, name='profile_edit'),

    path('tweet/new/', views.tweet_create, name='tweet_create'),
    path('tweet/<int:pk>/edit/', views.tweet_update, name='tweet_update'),
    path('tweet/<int:pk>/delete/', views.tweet_delete, name='tweet_delete'),
]