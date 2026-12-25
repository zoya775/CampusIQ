from .views import serve_media
from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static

urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/accounts/", include("accounts.urls")),
    path("api/campus/", include("campus.urls")),
]

# Serve uploaded files during development
if settings.DEBUG:
    urlpatterns += [
        path("media/<path:path>", serve_media, name="serve-media"),
    ]
