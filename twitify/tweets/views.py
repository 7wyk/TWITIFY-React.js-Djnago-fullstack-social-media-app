# tweets/views.py
from django.shortcuts import render, redirect, get_object_or_404
from django.contrib.auth import login, logout
from django.contrib.auth.decorators import login_required
from django.contrib.auth.models import User
from .models import Tweet, Profile
from .forms import SignUpForm, ProfileForm, TweetForm
from django.http import HttpResponseForbidden

def home(request):
    """
    Homepage: show all tweets from all users (most recent first).
    """
    tweets = Tweet.objects.select_related('user').all()
    return render(request, 'tweets/home.html', {'tweets': tweets})

def register(request):
    """
    User registration view.
    """
    if request.method == 'POST':
        form = SignUpForm(request.POST)
        profile_form = ProfileForm(request.POST, request.FILES)
        if form.is_valid() and profile_form.is_valid():
            user = form.save()
            profile = user.profile
            profile.bio = profile_form.cleaned_data.get('bio')
            if profile_form.cleaned_data.get('profile_pic'):
                profile.profile_pic = profile_form.cleaned_data.get('profile_pic')
            profile.save()
            login(request, user)
            return redirect('tweets:home')
    else:
        form = SignUpForm()
        profile_form = ProfileForm()
    return render(request, 'tweets/register.html', {'form': form, 'profile_form': profile_form})


def profile(request, username):
    """
    Profile page: show user details and only that user's tweets.
    """
    user = get_object_or_404(User, username=username)
    tweets = user.tweets.all()
    return render(request, 'tweets/profile.html', {'profile_user': user, 'tweets': tweets})


@login_required
def tweet_create(request):
    """
    Create a new tweet. Authenticated users only.
    """
    if request.method == 'POST':
        form = TweetForm(request.POST, request.FILES)
        if form.is_valid():
            tweet = form.save(commit=False)
            tweet.user = request.user
            tweet.save()
            return redirect('tweets:home')
    else:
        form = TweetForm()
    return render(request, 'tweets/tweet_form.html', {'form': form, 'action': 'Create'})


@login_required
def tweet_update(request, pk):
    """
    Update an existing tweet. Only tweet owner can edit.
    """
    tweet = get_object_or_404(Tweet, pk=pk)
    if tweet.user != request.user:
        return HttpResponseForbidden("You are not allowed to edit this tweet.")
    if request.method == 'POST':
        form = TweetForm(request.POST, request.FILES, instance=tweet)
        if form.is_valid():
            form.save()
            return redirect('tweets:profile', username=request.user.username)
    else:
        form = TweetForm(instance=tweet)
    return render(request, 'tweets/tweet_form.html', {'form': form, 'action': 'Edit'})


@login_required
def tweet_delete(request, pk):
    """
    Delete a tweet. Only owner can delete.
    """
    tweet = get_object_or_404(Tweet, pk=pk)
    if tweet.user != request.user:
        return HttpResponseForbidden("You are not allowed to delete this tweet.")
    if request.method == 'POST':
        tweet.delete()
        return redirect('tweets:profile', username=request.user.username)
    return render(request, 'tweets/tweet_confirm_delete.html', {'tweet': tweet})


def logout_view(request):
    """
    Log the user out and redirect to homepage.
    Works with both GET and POST requests.
    """
    logout(request)
    return redirect('tweets:home')
