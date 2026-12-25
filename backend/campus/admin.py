
from django.contrib import admin
from .models import (
    Announcement,
    Event,
    EventRegistration,
    Examination,
    Resource,
    Subject,
)
from .models import (
    Association,
    AssociationCommitteeMember,
    AssociationAnnouncement,
    AssociationFeeNotice,
)


@admin.register(Announcement)
class AnnouncementAdmin(admin.ModelAdmin):
    list_display = (
        "title",
        "category",
        "audience",
        "is_published",
        "created_at",
    )

    list_filter = (
        "category",
        "audience",
        "is_published",
    )

    search_fields = ("title", "content")


@admin.register(Event)
class EventAdmin(admin.ModelAdmin):
    list_display = (
        "title",
        "venue",
        "start_datetime",
        "status",
        "capacity",
    )

    list_filter = (
        "status",
        "department",
        "program",
    )

    search_fields = (
        "title",
        "description",
        "venue",
    )

    date_hierarchy = "start_datetime"


@admin.register(EventRegistration)
class EventRegistrationAdmin(admin.ModelAdmin):
    list_display = (
        "event",
        "student",
        "status",
        "registered_at",
    )

    list_filter = ("status", "event")

    search_fields = (
        "event__title",
        "student__username",
    )

@admin.register(Subject)
class SubjectAdmin(admin.ModelAdmin):
    list_display = (
        "name",
        "code",
        "department",
        "program",
        "study_year",
        "semester",
        "is_active",
    )

    list_filter = (
        "department",
        "program",
        "study_year",
        "semester",
        "is_active",
    )

    search_fields = ("name", "code", "department")

@admin.register(Examination)
class ExaminationAdmin(admin.ModelAdmin):
    list_display = (
        "subject",
        "exam_type",
        "exam_date",
        "start_time",
        "end_time",
        "department",
        "study_year",
    )

    list_filter = (
        "exam_type",
        "exam_date",
        "department",
        "program",
        "study_year",
        "semester",
    )

    search_fields = ("title", "subject", "venue")
    date_hierarchy = "exam_date"


@admin.register(Resource)
class ResourceAdmin(admin.ModelAdmin):
    list_display = (
        "title",
        "subject",
        "category",
        "program",
        "study_year",
        "semester",
        "uploaded_by",
        "uploaded_at",
    )

    list_filter = (
        "category",
        "program",
        "department",
        "study_year",
        "semester",
    )

    search_fields = (
        "title",
        "subject",
        "description",
    )

    date_hierarchy = "uploaded_at"

@admin.register(Association)
class AssociationAdmin(admin.ModelAdmin):
    list_display = (
        "abbreviation",
        "name",
        "program",
        "department",
        "faculty_coordinator",
        "is_active",
    )

    list_filter = ("program", "department", "is_active")

    search_fields = (
        "name",
        "abbreviation",
        "department",
    )

@admin.register(AssociationCommitteeMember)
class AssociationCommitteeMemberAdmin(admin.ModelAdmin):
    list_display = (
        "student",
        "association",
        "position",
        "academic_year",
        "study_year",
        "division",
    )

    list_filter = (
        "association",
        "academic_year",
        "study_year",
        "division",
        "position",
    )

    search_fields = (
        "student__username",
        "student__first_name",
        "student__last_name",
        "position",
        "association__abbreviation",
    )

@admin.register(AssociationAnnouncement)
class AssociationAnnouncementAdmin(admin.ModelAdmin):
    list_display = (
        "title",
        "association",
        "published_by",
        "published_at",
        "is_published",
    )

    list_filter = (
        "association",
        "is_published",
        "published_at",
    )

    search_fields = (
        "title",
        "content",
        "association__abbreviation",
    )

    readonly_fields = ("published_at",)

@admin.register(AssociationFeeNotice)
class AssociationFeeNoticeAdmin(admin.ModelAdmin):
    list_display = (
        "title",
        "association",
        "academic_year",
        "amount",
        "due_date",
        "is_published",
    )

    list_filter = (
        "association",
        "academic_year",
        "is_published",
    )

    search_fields = (
        "title",
        "association__abbreviation",
    )

    readonly_fields = ("published_at",)