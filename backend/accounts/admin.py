from django.contrib import admin
from .models import Profile


@admin.register(Profile)
class ProfileAdmin(admin.ModelAdmin):
    list_display = (
        "user",
        "role",
        "department",
        "program",
        "study_year",
    )

    list_filter = (
        "role",
        "department",
        "program",
    )

    search_fields = (
        "user__username",
        "user__first_name",
        "user__last_name",
    )

# Register your models here.
