from rest_framework import serializers
from .models import Announcement, Subject
from .models import (Event, EventRegistration, Examination, Resource, AssignmentSubmission,Association, AssociationCommitteeMember, AssociationAnnouncement, AssociationFeeNotice,)

class SubjectSerializer(serializers.ModelSerializer):
    class Meta:
        model = Subject
        fields = [
            "id",
            "name",
            "code",
            "department",
            "program",
            "study_year",
            "semester",
            "is_active",
        ]
        read_only_fields = ["id"]

class AnnouncementSerializer(serializers.ModelSerializer):
    created_by_name = serializers.SerializerMethodField()

    class Meta:
        model = Announcement
        fields = [
            "id",
            "title",
            "content",
            "category",
            "audience",
            "department",
            "program",
            "study_year",
            "created_by_name",
            "created_at",
            "published_at",
            "expires_at",
        ]

        read_only_fields = [
            "id",
            "created_by_name",
            "created_at",
            "published_at",
        ]

    def get_created_by_name(self, obj):
        if obj.created_by:
            return obj.created_by.get_full_name() or obj.created_by.username
        return "Campus Administration"

    
class EventSerializer(serializers.ModelSerializer):
    registered_count = serializers.SerializerMethodField()
    is_registered = serializers.SerializerMethodField()

    class Meta:
        model = Event
        fields = [
            "id",
            "title",
            "description",
            "venue",
            "start_datetime",
            "end_datetime",
            "registration_deadline",
            "capacity",
            "department",
            "program",
            "study_year",
            "status",
            "registered_count",
            "is_registered",
        ]

    def get_registered_count(self, obj):
        return obj.registrations.filter(status="registered").count()

    def get_is_registered(self, obj):
        request = self.context.get("request")
        if not request or not request.user.is_authenticated:
            return False

        return obj.registrations.filter(
            student=request.user,
            status="registered",
        ).exists()


class EventRegistrationSerializer(serializers.ModelSerializer):
    event_title = serializers.CharField(
        source="event.title",
        read_only=True,
    )

    class Meta:
        model = EventRegistration
        fields = [
            "id",
            "event",
            "event_title",
            "status",
            "registered_at",
        ]
        read_only_fields = [
            "id",
            "event_title",
            "status",
            "registered_at",
        ]


class ExaminationSerializer(serializers.ModelSerializer):
    subject_details = serializers.SerializerMethodField()
    def get_subject_details(self, obj):
        if obj.subject_ref:
            return {
                "id": obj.subject_ref.id,
                "name": obj.subject_ref.name,
                "code": obj.subject_ref.code,
            }
        return None

    class Meta:
        model = Examination
        fields = [
            "id",
            "title",
            "subject",
            "subject_details",
            "exam_type",
            "exam_date",
            "start_time",
            "end_time",
            "venue",
            "instructions",
            "department",
            "program",
            "study_year",
            "semester",
        ]


class ResourceSerializer(serializers.ModelSerializer):
    subject_details = serializers.SerializerMethodField()
    uploaded_by_name = serializers.SerializerMethodField()
    file_url = serializers.SerializerMethodField()

    def get_subject_details(self, obj):
        if obj.subject_ref:
            return {
                "id": obj.subject_ref.id,
                "name": obj.subject_ref.name,
                "code": obj.subject_ref.code,
            }
        return None

    class Meta:
        model = Resource
        fields = [
            "id",
            "title",
            "description",
            "subject",
            "subject_details",
            "category",
            "due_date",
            "file",
            "file_url",
            "department",
            "program",
            "study_year",
            "semester",
            "uploaded_by_name",
            "uploaded_at",
        ]

    def get_uploaded_by_name(self, obj):
        if obj.uploaded_by:
            return (
                obj.uploaded_by.get_full_name()
                or obj.uploaded_by.username
            )
        return "Campus Administration"

    def get_file_url(self, obj):
        request = self.context.get("request")

        if obj.file and request:
            return request.build_absolute_uri(obj.file.url)

        return None

class AssignmentSubmissionSerializer(serializers.ModelSerializer):
    student_name = serializers.SerializerMethodField()
    student_username = serializers.CharField(
        source="student.username",
        read_only=True
    )
    file_url = serializers.SerializerMethodField()

    class Meta:
        model = AssignmentSubmission
        fields = [
            "id",
            "assignment",
            "student",
            "student_name",
            "student_username",
            "file",
            "file_url",
            "submitted_at",
        ]
        read_only_fields = [
            "id",
            "assignment",
            "student",
            "student_name",
            "student_username",
            "file_url",
            "submitted_at",
        ]

    def get_student_name(self, obj):
        full_name = obj.student.get_full_name()
        return full_name or obj.student.username

    def get_file_url(self, obj):
        request = self.context.get("request")

        if not obj.file:
            return None

        file_url = obj.file.url

        if request:
            return request.build_absolute_uri(file_url)

        return file_url

class AssociationSerializer(serializers.ModelSerializer):
    faculty_coordinator_name = serializers.SerializerMethodField()

    class Meta:
        model = Association
        fields = [
            "id",
            "name",
            "abbreviation",
            "description",
            "program",
            "department",
            "faculty_coordinator_name",
            "logo",
            "is_active",
        ]

    def get_faculty_coordinator_name(self, obj):
        if obj.faculty_coordinator:
            return (
                obj.faculty_coordinator.get_full_name()
                or obj.faculty_coordinator.username
            )
        return None


class AssociationCommitteeMemberSerializer(serializers.ModelSerializer):
    student_name = serializers.SerializerMethodField()

    class Meta:
        model = AssociationCommitteeMember
        fields = [
            "id",
            "student",
            "student_name",
            "position",
            "academic_year",
            "study_year",
            "division",
        ]

    def get_student_name(self, obj):
        return (
            obj.student.get_full_name()
            or obj.student.username
        )


class AssociationAnnouncementSerializer(serializers.ModelSerializer):
    published_by_name = serializers.SerializerMethodField()

    class Meta:
        model = AssociationAnnouncement
        fields = [
            "id",
            "association",
            "title",
            "content",
            "published_by_name",
            "published_at",
        ]
        read_only_fields = [
            "id",
            "association",
            "published_by_name",
            "published_at",
        ]

    def get_published_by_name(self, obj):
        if obj.published_by:
            return (
                obj.published_by.get_full_name()
                or obj.published_by.username
            )
        return "Campus Administration"


class AssociationFeeNoticeSerializer(serializers.ModelSerializer):
    published_by_name = serializers.SerializerMethodField()

    class Meta:
        model = AssociationFeeNotice
        fields = [
            "id",
            "association",
            "academic_year",
            "title",
            "amount",
            "due_date",
            "instructions",
            "published_by_name",
            "published_at",
        ]
        read_only_fields = [
            "id",
            "published_by_name",
            "published_at",
        ]

    def get_published_by_name(self, obj):
        if obj.published_by:
            return (
                obj.published_by.get_full_name()
                or obj.published_by.username
            )
        return "Campus Administration"
