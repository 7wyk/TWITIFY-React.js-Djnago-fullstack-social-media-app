from rest_framework import viewsets, status, generics
from rest_framework.decorators import api_view, permission_classes, action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework.authtoken.models import Token
from django.contrib.auth import authenticate
from django.contrib.auth.models import User
from django.shortcuts import get_object_or_404
from .models import Tweet, Profile
from .serializers import (
    TweetSerializer, 
    UserSerializer, 
    RegisterSerializer,
    ProfileUpdateSerializer
)


class RegisterAPIView(generics.CreateAPIView):
    """API endpoint for user registration"""
    queryset = User.objects.all()
    serializer_class = RegisterSerializer
    permission_classes = [AllowAny]
    
    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = serializer.save()
        
        # Create token for the new user
        token, created = Token.objects.get_or_create(user=user)
        
        return Response({
            'user': UserSerializer(user).data,
            'token': token.key
        }, status=status.HTTP_201_CREATED)


@api_view(['POST'])
@permission_classes([AllowAny])
def login_api_view(request):
    """API endpoint for user login"""
    username = request.data.get('username')
    password = request.data.get('password')
    
    if not username or not password:
        return Response(
            {'error': 'Please provide both username and password'},
            status=status.HTTP_400_BAD_REQUEST
        )
    
    user = authenticate(username=username, password=password)
    
    if not user:
        return Response(
            {'error': 'Invalid credentials'},
            status=status.HTTP_401_UNAUTHORIZED
        )
    
    token, created = Token.objects.get_or_create(user=user)
    
    return Response({
        'user': UserSerializer(user).data,
        'token': token.key
    })


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def logout_api_view(request):
    """API endpoint for user logout"""
    try:
        # Delete the user's token
        request.user.auth_token.delete()
        return Response({'message': 'Successfully logged out'}, status=status.HTTP_200_OK)
    except Exception as e:
        return Response({'error': str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def current_user_api_view(request):
    """API endpoint to get current authenticated user"""
    serializer = UserSerializer(request.user)
    return Response(serializer.data)


class TweetViewSet(viewsets.ModelViewSet):
    """API viewset for tweet CRUD operations"""
    queryset = Tweet.objects.select_related('user', 'user__profile').all()
    serializer_class = TweetSerializer
    
    def get_permissions(self):
        """Allow anyone to view tweets, but require authentication for create/update/delete"""
        if self.action in ['list', 'retrieve']:
            permission_classes = [AllowAny]
        else:
            permission_classes = [IsAuthenticated]
        return [permission() for permission in permission_classes]
    
    def perform_create(self, serializer):
        """Set the tweet user to the current authenticated user"""
        serializer.save(user=self.request.user)
    
    def update(self, request, *args, **kwargs):
        """Only allow users to update their own tweets"""
        tweet = self.get_object()
        if tweet.user != request.user:
            return Response(
                {'error': 'You can only edit your own tweets'},
                status=status.HTTP_403_FORBIDDEN
            )
        return super().update(request, *args, **kwargs)
    
    def destroy(self, request, *args, **kwargs):
        """Only allow users to delete their own tweets"""
        tweet = self.get_object()
        if tweet.user != request.user:
            return Response(
                {'error': 'You can only delete your own tweets'},
                status=status.HTTP_403_FORBIDDEN
            )
        return super().destroy(request, *args, **kwargs)


class UserProfileViewSet(viewsets.ReadOnlyModelViewSet):
    """API viewset for viewing user profiles"""
    queryset = User.objects.select_related('profile').all()
    serializer_class = UserSerializer
    lookup_field = 'username'
    permission_classes = [AllowAny]
    
    @action(detail=True, methods=['get'])
    def tweets(self, request, username=None):
        """Get all tweets for a specific user"""
        user = self.get_object()
        tweets = Tweet.objects.filter(user=user).select_related('user', 'user__profile')
        serializer = TweetSerializer(tweets, many=True)
        return Response(serializer.data)


@api_view(['PUT', 'PATCH'])
@permission_classes([IsAuthenticated])
def update_profile_api_view(request):
    """API endpoint to update current user's profile"""
    serializer = ProfileUpdateSerializer(
        request.user.profile, 
        data=request.data, 
        partial=True
    )
    
    if serializer.is_valid():
        serializer.save()
        return Response(UserSerializer(request.user).data)
    
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['DELETE'])
@permission_classes([IsAuthenticated])
def remove_profile_picture_api_view(request):
    """API endpoint to remove profile picture"""
    profile = request.user.profile
    if profile.profile_pic:
        profile.profile_pic.delete()
        profile.profile_pic = None
        profile.save()
        return Response({'message': 'Profile picture removed successfully'})
    return Response({'error': 'No profile picture to remove'}, status=status.HTTP_400_BAD_REQUEST)
