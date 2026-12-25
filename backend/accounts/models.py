from django.db import models
from django.contrib.auth.models import User
from django.db.models.signals import post_save
from django.dispatch import receiver

class Profile(models.Model):

    ROLE_CHOICES = [
        ("student", "Student"),
        ("faculty", "Faculty"),
        ("admin", "Administrator"),
    ]

    PROGRAM_CHOICES = [
        ("BTECH", "B.Tech"),
        ("DIPLOMA", "Diploma"),
        ("MTECH", "M.Tech"),
        ("MBA", "mba"),
        ("OTHER", "Other"),
    ]

    DEPARTMENT_CHOICES = [
            ("Mechanical Engineering","ME"),
            ("Civil Engineering","CE"),
            ("Electrical Engineering","EE"),
            ("Electronics and Telecommunication Engineering","ENTC"),
            ("Computer Science And Engineering", "CSE"),
            ("Computer Science And Engineering (AIML)", "AIML"),
            ("Information Technology", "IT"),
            ("Other", "OTHER"),
        ]

    user = models.OneToOneField(
        User,
        on_delete=models.CASCADE,
        related_name="profile"
    )

    role = models.CharField(
        max_length=20,
        choices=ROLE_CHOICES,
        default="student"
    )

    department = models.CharField(
        max_length=100,
        choices=DEPARTMENT_CHOICES,
        blank=True
    )

    program = models.CharField(
        max_length=20,
        choices=PROGRAM_CHOICES,
        blank=True
    )

    subjects = models.ManyToManyField(
    "campus.Subject",
    blank=True,
    related_name="faculty_members",
    limit_choices_to={"is_active": True},
)

    study_year = models.PositiveSmallIntegerField(
        null=True,
        blank=True
    )

    semester = models.PositiveSmallIntegerField(
        null=True,
        blank=True
    )

    admission_year = models.PositiveSmallIntegerField(
        null=True,
        blank=True
    )

    expected_graduation_year = models.PositiveSmallIntegerField(
        null=True,
        blank=True
    )

    def __str__(self):
        return f"{self.user.username} - {self.role}"

# Create your models here.
@receiver(post_save, sender=User)
def create_user_profile(sender, instance, created, **kwargs):
    if created:
        Profile.objects.create(user=instance)


@receiver(post_save, sender=User)
def save_user_profile(sender, instance, **kwargs):
    if hasattr(instance, "profile"):
        instance.profile.save()
