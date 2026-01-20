from rest_framework import serializers
from django.contrib.auth.models import User
from .models import Tweet, Profile


class ProfileSerializer(serializers.ModelSerializer):
    """Serializer for user profile data"""
    class Meta:
        model = Profile
        fields = ['bio', 'profile_pic', 'location', 'website']


class UserSerializer(serializers.ModelSerializer):
    """Serializer for user data with nested profile"""
    profile = ProfileSerializer(read_only=True)
    
    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'first_name', 'last_name', 'profile']
        read_only_fields = ['id']


class TweetSerializer(serializers.ModelSerializer):
    """Serializer for tweet data with user information"""
    user = UserSerializer(read_only=True)
    
    class Meta:
        model = Tweet
        fields = ['id', 'user', 'content', 'image', 'created_at']
        read_only_fields = ['id', 'created_at', 'user']


class RegisterSerializer(serializers.ModelSerializer):
    """Serializer for user registration"""
    password = serializers.CharField(write_only=True, min_length=8)
    password2 = serializers.CharField(write_only=True, min_length=8)
    bio = serializers.CharField(required=False, allow_blank=True)
    profile_pic = serializers.ImageField(required=False, allow_null=True)
    
    class Meta:
        model = User
        fields = ['username', 'email', 'password', 'password2', 'first_name', 'last_name', 'bio', 'profile_pic']
    
    def validate(self, data):
        if data['password'] != data['password2']:
            raise serializers.ValidationError({"password": "Passwords must match."})
        return data
    
    def create(self, validated_data):
        # Remove password2 and profile fields
        validated_data.pop('password2')
        bio = validated_data.pop('bio', '')
        profile_pic = validated_data.pop('profile_pic', None)
        
        # Create user
        user = User.objects.create_user(
            username=validated_data['username'],
            email=validated_data['email'],
            password=validated_data['password'],
            first_name=validated_data.get('first_name', ''),
            last_name=validated_data.get('last_name', '')
        )
        
        # Update profile
        profile = user.profile
        profile.bio = bio
        if profile_pic:
            profile.profile_pic = profile_pic
        profile.save()
        
        return user


class ProfileUpdateSerializer(serializers.ModelSerializer):
    """Serializer for updating user profile"""
    username = serializers.CharField(source='user.username', required=False)
    email = serializers.EmailField(source='user.email', required=False)
    first_name = serializers.CharField(source='user.first_name', required=False, allow_blank=True)
    last_name = serializers.CharField(source='user.last_name', required=False, allow_blank=True)
    
    class Meta:
        model = Profile
        fields = ['username', 'email', 'first_name', 'last_name', 'bio', 'profile_pic', 'location', 'website']
    
    def update(self, instance, validated_data):
        # Update user fields
        user_data = validated_data.pop('user', {})
        user = instance.user
        
        user.username = user_data.get('username', user.username)
        user.email = user_data.get('email', user.email)
        user.first_name = user_data.get('first_name', user.first_name)
        user.last_name = user_data.get('last_name', user.last_name)
        user.save()
        
        # Update profile fields
        instance.bio = validated_data.get('bio', instance.bio)
        instance.location = validated_data.get('location', instance.location)
        instance.website = validated_data.get('website', instance.website)
        
        if 'profile_pic' in validated_data:
            instance.profile_pic = validated_data['profile_pic']
        
        instance.save()
        return instance
