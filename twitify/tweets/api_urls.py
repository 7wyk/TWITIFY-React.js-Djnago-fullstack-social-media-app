from django.urls import path, include
from rest_framework.routers import DefaultRouter
from . import api_views

router = DefaultRouter()
router.register(r'tweets', api_views.TweetViewSet, basename='tweet')
router.register(r'profiles', api_views.UserProfileViewSet, basename='profile')

urlpatterns = [
    # Authentication endpoints
    path('auth/register/', api_views.RegisterAPIView.as_view(), name='api_register'),
    path('auth/login/', api_views.login_api_view, name='api_login'),
    path('auth/logout/', api_views.logout_api_view, name='api_logout'),
    path('auth/user/', api_views.current_user_api_view, name='api_current_user'),
    
    # Profile update endpoints
    path('profile/update/', api_views.update_profile_api_view, name='api_profile_update'),
    path('profile/remove-picture/', api_views.remove_profile_picture_api_view, name='api_remove_profile_pic'),
    
    # Router URLs (tweets and profiles)
    path('', include(router.urls)),
]
