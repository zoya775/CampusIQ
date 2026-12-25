
from django.contrib.auth import authenticate
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.authtoken.models import Token
from rest_framework import status

from rest_framework import generics
from .models import Profile
from .serializers import AdminUserSerializer, ProfileSerializer

from django.db.models import Q
from rest_framework.permissions import BasePermission


class LoginView(APIView):
    permission_classes = [AllowAny]
    authentication_classes = []

    def post(self, request):
        username = request.data.get("username", "")
        password = request.data.get("password", "")

        user = authenticate(
            request,
            username=username,
            password=password
        )

        if user is None:
            return Response(
                {"detail": "Invalid username or password."},
                status=status.HTTP_400_BAD_REQUEST
            )

        if not user.is_active:
            return Response(
                {"detail": "This account is inactive."},
                status=status.HTTP_403_FORBIDDEN
            )

        token, _ = Token.objects.get_or_create(user=user)

        return Response({
            "token": token.key,
            "username": user.username,
            "first_name": user.first_name,
            "last_name": user.last_name,
        })

class MyProfileView(generics.RetrieveUpdateAPIView):
    serializer_class = ProfileSerializer
    permission_classes = [IsAuthenticated]

    def get_object(self):
        return self.request.user.profile

class IsAdminRole(BasePermission):
    """
    Allow access only to users whose profile role is admin.
    """

    def has_permission(self, request, view):
        return (
            request.user.is_authenticated
            and hasattr(request.user, "profile")
            and request.user.profile.role == "admin"
        )


class AdminUserListView(generics.ListCreateAPIView):
    serializer_class = AdminUserSerializer
    permission_classes = [IsAuthenticated, IsAdminRole]

    def get_queryset(self):
        queryset = Profile.objects.select_related("user").all()

        # Search by username, name, email, or department
        search = self.request.query_params.get("search")

        if search:
            queryset = queryset.filter(
                Q(user__username__icontains=search)
                | Q(user__first_name__icontains=search)
                | Q(user__last_name__icontains=search)
                | Q(user__email__icontains=search)
                | Q(department__icontains=search)
            )

        # Filter by role
        role = self.request.query_params.get("role")

        if role:
            queryset = queryset.filter(role=role)

        # Filter by department
        department = self.request.query_params.get("department")

        if department:
            queryset = queryset.filter(
                department__icontains=department
            )

        return queryset.order_by("user__first_name", "user__username")


class AdminUserDetailView(generics.RetrieveUpdateAPIView):
    serializer_class = AdminUserSerializer
    permission_classes = [IsAuthenticated, IsAdminRole]
    queryset = Profile.objects.select_related("user").all()

    def update(self, request, *args, **kwargs):
        instance = self.get_object()

        # Prevent an administrator from deactivating their own account
        if (
            instance.user == request.user
            and request.data.get("is_active") is False
        ):
            return Response(
                {"detail": "You cannot deactivate your own account."},
                status=400
            )

        # Prevent an administrator from removing their own admin role
        if (
            instance.user == request.user
            and request.data.get("role") not in (None, "admin")
        ):
            return Response(
                {"detail": "You cannot change your own administrator role."},
                status=400
            )

        return super().update(request, *args, **kwargs)