from django.urls import path
from .views import RegisterMonitorManView
from rest_framework.authtoken.views import obtain_auth_token

urlpatterns = [
    path('register/', RegisterMonitorManView.as_view(), name='register'),
    path('login/', obtain_auth_token, name='api_token_auth'),
]
