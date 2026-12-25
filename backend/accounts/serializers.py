import profile

from rest_framework import serializers
from .models import Profile
from campus.models import Subject
from django.contrib.auth import get_user_model


class ProfileSerializer(serializers.ModelSerializer):
    subjects = serializers.PrimaryKeyRelatedField(
    many=True,
    queryset=Subject.objects.filter(is_active=True),
    required=False,
    write_only=True
)

    subject_details = serializers.SerializerMethodField()
    user_id = serializers.IntegerField(source="user.id", read_only=True)
    username = serializers.CharField(source="user.username", read_only=True)
    first_name = serializers.CharField(
        source="user.first_name", required=False, allow_blank=True
    )
    last_name = serializers.CharField(
        source="user.last_name", required=False, allow_blank=True
    )
    email = serializers.EmailField(
        source="user.email", required=False, allow_blank=True
    )

    class Meta:
        model = Profile
        fields = [
            "id",
            "user_id",
            "username",
            "first_name",
            "last_name",
            "email",
            "role",
            "department",
            "program",
            "study_year",
            "semester",
            "subjects",
            "subject_details",
            "admission_year",
            "expected_graduation_year",
            
        ]
        read_only_fields = ["id", "username", "role"]

    def get_subject_details(self, obj):
        return [
            {
                "id": subject.id,
                "name": subject.name,
                "code": subject.code,
            }
            for subject in obj.subjects.filter(is_active=True)
        ]

    def update(self, instance, validated_data):
        user_data = validated_data.pop("user", {})
        subjects_data = validated_data.pop("subjects", None)

        # Update Django User details
        for field, value in user_data.items():
            setattr(instance.user, field, value)

        if user_data:
            instance.user.save()

        # Update academic Profile details
        for field, value in validated_data.items():
            setattr(instance, field, value)

        instance.save()

        # Update faculty subjects
        if subjects_data is not None:
            instance.subjects.set(subjects_data)

        return instance

    def validate(self, attrs):
            attrs = super().validate(attrs)

            role = self.instance.role if self.instance else attrs.get("role", "student")

            if role == "student":
                return attrs

            if role == "faculty":
                attrs.pop("study_year", None)
                attrs.pop("semester", None)
                attrs.pop("admission_year", None)
                attrs.pop("expected_graduation_year", None)

            elif role == "admin":
                attrs.pop("department", None)
                attrs.pop("program", None)
                attrs.pop("study_year", None)
                attrs.pop("semester", None)
                attrs.pop("admission_year", None)
                attrs.pop("expected_graduation_year", None)
            if role != "faculty":
                attrs.pop("subjects", None)

            return attrs


class AdminUserSerializer(serializers.ModelSerializer):
    user_id = serializers.IntegerField(source="user.id", read_only=True)
    username = serializers.CharField(
    source="user.username",
    required=False
)   
    password = serializers.CharField(
    write_only=True,
    required=False,
    min_length=8
)

    first_name = serializers.CharField(
        source="user.first_name",
        required=False,
        allow_blank=True
    )

    last_name = serializers.CharField(
        source="user.last_name",
        required=False,
        allow_blank=True
    )

    email = serializers.EmailField(
        source="user.email",
        required=False,
        allow_blank=True
    )

    is_active = serializers.BooleanField(
        source="user.is_active",
        required=False
    )

    subjects = serializers.PrimaryKeyRelatedField(
    many=True,
    queryset=Subject.objects.filter(is_active=True),
    required=False
    )

    class Meta:
        model = Profile
        fields = [
            "id",
            "user_id",
            "username",
            "password",
            "first_name",
            "last_name",
            "email",
            "role",
            "department",
            "department",
            "subjects",
            "program",
            "program",
            "study_year",
            "semester",
            "admission_year",
            "expected_graduation_year",
            "is_active",
        ]

    def create(self, validated_data):
        user_data = validated_data.pop("user", {})
        subjects = validated_data.pop("subjects", [])
        username = user_data.get("username")
        password = validated_data.pop("password", None)

        if not username:
            raise serializers.ValidationError({
                "username": "Username is required."
            })

        if not password:
            raise serializers.ValidationError({
                "password": "Password is required."
            })

        User = get_user_model()

        user = User.objects.create_user(
            username=username,
            password=password,
            first_name=user_data.get("first_name", ""),
            last_name=user_data.get("last_name", ""),
            email=user_data.get("email", ""),
        )

        # The existing User creation signal should create the Profile.
        profile = Profile.objects.get(user=user)

        for field, value in validated_data.items():
            setattr(profile, field, value)

        profile.save()
        
        if subjects:
            profile.subjects.set(subjects)

        return profile

    def update(self, instance, validated_data):
        user_data = validated_data.pop("user", {})
        subjects = validated_data.pop("subjects", None)

        for field, value in user_data.items():
            setattr(instance.user, field, value)

        if user_data:
            instance.user.save()

        for field, value in validated_data.items():
            setattr(instance, field, value)

        instance.save()

        if subjects is not None:
            instance.subjects.set(subjects)

        return instance