from django.urls import path
from .views import (
    LoginView,
    MyProfileView,
    AdminUserListView,
    AdminUserDetailView,
)

urlpatterns = [
    path("login/", LoginView.as_view(), name="login"),
    path("me/", MyProfileView.as_view(), name="my-profile"),

    # Admin User Management
    path("users/", AdminUserListView.as_view(), name="admin-user-list"),
    path("users/<int:pk>/", AdminUserDetailView.as_view(), name="admin-user-detail"),
]