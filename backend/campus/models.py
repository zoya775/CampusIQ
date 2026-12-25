
from django.db import models
from django.contrib.auth.models import User
from django.utils import timezone

class Announcement(models.Model):

    CATEGORY_CHOICES = [
        ("general", "General"),
        ("academic", "Academic"),
        ("examination", "Examination"),
        ("event", "Event"),
        ("association", "Student Association"),
        ("placement", "Placement"),
    ]

    AUDIENCE_CHOICES = [
        ("all", "Everyone"),
        ("department", "Specific Department"),
        ("program", "Specific Program"),
        ("year", "Specific Study Year"),
    ]

    title = models.CharField(max_length=200)
    content = models.TextField()

    category = models.CharField(
        max_length=20,
        choices=CATEGORY_CHOICES,
        default="general",
    )

    audience = models.CharField(
        max_length=20,
        choices=AUDIENCE_CHOICES,
        default="all",
    )

    department = models.CharField(max_length=100, blank=True)
    program = models.CharField(max_length=20, blank=True)
    study_year = models.PositiveSmallIntegerField(
        null=True,
        blank=True,
    )

    created_by = models.ForeignKey(
        User,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="campus_announcements",
    )

    created_at = models.DateTimeField(auto_now_add=True)
    published_at = models.DateTimeField(null=True, blank=True)
    expires_at = models.DateTimeField(null=True, blank=True)

    is_published = models.BooleanField(default=False)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return self.title

    def publish(self):
        self.is_published = True
        if self.published_at is None:
            self.published_at = timezone.now()
        self.save()


class Event(models.Model):

    STATUS_CHOICES = [
        ("upcoming", "Upcoming"),
        ("completed", "Completed"),
        ("cancelled", "Cancelled"),
    ]

    title = models.CharField(max_length=200)
    description = models.TextField()
    venue = models.CharField(max_length=200)

    start_datetime = models.DateTimeField()
    end_datetime = models.DateTimeField()
    registration_deadline = models.DateTimeField(
        null=True,
        blank=True,
    )

    capacity = models.PositiveIntegerField(
        null=True,
        blank=True,
    )

    department = models.CharField(
        max_length=100,
        blank=True,
    )
    program = models.CharField(
        max_length=20,
        blank=True,
    )
    study_year = models.PositiveSmallIntegerField(
        null=True,
        blank=True,
    )

    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default="upcoming",
    )

    created_by = models.ForeignKey(
        "auth.User",
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="campus_events",
    )

    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["start_datetime"]

    def __str__(self):
        return self.title

class EventRegistration(models.Model):

    STATUS_CHOICES = [
        ("registered", "Registered"),
        ("cancelled", "Cancelled"),
    ]

    event = models.ForeignKey(
        Event,
        on_delete=models.CASCADE,
        related_name="registrations",
    )

    student = models.ForeignKey(
        "auth.User",
        on_delete=models.CASCADE,
        related_name="event_registrations",
    )

    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default="registered",
    )

    registered_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=["event", "student"],
                name="unique_event_student_registration",
            )
        ]
        ordering = ["-registered_at"]

    def __str__(self):
        return f"{self.student.username} - {self.event.title}"

class Subject(models.Model):
    PROGRAM_CHOICES = [
        ("BTECH", "B.Tech"),
        ("DIPLOMA", "Diploma"),
        ("MTECH", "M.Tech"),
        ("MBA", "MBA"),
        ("OTHER", "Other"),
    ]

    name = models.CharField(max_length=150)
    code = models.CharField(max_length=20, unique=True)
    department = models.CharField(max_length=100)
    program = models.CharField(
        max_length=20,
        choices=PROGRAM_CHOICES,
    )
    study_year = models.PositiveSmallIntegerField()
    semester = models.PositiveSmallIntegerField()
    is_active = models.BooleanField(default=True)

    def __str__(self):
        return f"{self.code} - {self.name}"
    
class Examination(models.Model):
    EXAM_TYPE_CHOICES = [
        ("internal", "Internal Assessment"),
        ("midterm", "Mid-term Examination"),
        ("practical", "Practical Examination"),
        ("semester", "Semester Examination"),
        ("other", "Other"),
    ]

    title = models.CharField(max_length=200)
    subject = models.CharField(max_length=150)
    subject_ref = models.ForeignKey(
    "campus.Subject",
    on_delete=models.PROTECT,
    related_name="examinations",
    null=True,
    blank=True,
)
    exam_type = models.CharField(
        max_length=20,
        choices=EXAM_TYPE_CHOICES,
        default="semester",
    )
    exam_date = models.DateField()
    start_time = models.TimeField()
    end_time = models.TimeField()
    venue = models.CharField(max_length=200, blank=True)
    instructions = models.TextField(blank=True)

    department = models.CharField(max_length=100, blank=True)
    program = models.CharField(
    max_length=20,
    choices=[
        ("BTECH", "B.Tech"),
        ("DIPLOMA", "Diploma"),
        ("MTECH", "M.Tech"),
        ("OTHER", "Other"),
    ],
    blank=True
)
    study_year = models.PositiveSmallIntegerField(null=True, blank=True)
    semester = models.PositiveSmallIntegerField(null=True, blank=True)

    created_by = models.ForeignKey(
        User,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="campus_examinations",
    )
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["exam_date", "start_time"]

    def __str__(self):
        return f"{self.subject} - {self.exam_date}"


class Resource(models.Model):

    CATEGORY_CHOICES = [
        ("notes", "Lecture Notes"),
        ("presentation", "Presentations"),
        ("question_paper", "Question Papers"),
        ("reference", "Reference Material"),
        ("assignment", "Assignments"),
        ("timetables", "Timetables"),
        ("other", "Other"),
    ]

    title = models.CharField(max_length=200)
    description = models.TextField(blank=True)
    extracted_text = models.TextField(blank=True, default="")
    subject = models.CharField(max_length=150, blank=True)
    subject_ref = models.ForeignKey(
    "campus.Subject",
    on_delete=models.PROTECT,
    related_name="resources",
    null=True,
    blank=True,
)
    category = models.CharField(
        max_length=30,
        choices=CATEGORY_CHOICES,
        default="notes",
    )
    due_date = models.DateTimeField(
    null=True,
    blank=True,
)

    # The uploaded document
    file = models.FileField(upload_to="resources/")

    # Academic targeting
    department = models.CharField(max_length=100, blank=True)

    program = models.CharField(
        max_length=20,
        choices=[
            ("BTECH", "B.Tech"),
            ("DIPLOMA", "Diploma"),
            ("MTECH", "M.Tech"),
            ("OTHER", "Other"),
        ],
        blank=True,
    )

    study_year = models.PositiveSmallIntegerField(
        null=True,
        blank=True,
    )

    semester = models.PositiveSmallIntegerField(
        null=True,
        blank=True,
    )

    uploaded_by = models.ForeignKey(
        User,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="uploaded_resources",
    )

    uploaded_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-uploaded_at"]

    def __str__(self):
        return self.title


class AssignmentSubmission(models.Model):
    assignment = models.ForeignKey(
        Resource,
        on_delete=models.CASCADE,
        related_name="submissions",
    )

    student = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name="assignment_submissions",
    )

    file = models.FileField(
        upload_to="assignment_submissions/",
    )

    submitted_at = models.DateTimeField(
        auto_now=True,
    )

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=["assignment", "student"],
                name="unique_assignment_student_submission",
            )
        ]
        ordering = ["-submitted_at"]

    def __str__(self):
        return f"{self.student.username} - {self.assignment.title}"

class Association(models.Model):
    PROGRAM_CHOICES = [
        ("BTECH", "B.Tech"),
        ("DIPLOMA", "Diploma"),
        ("MTECH", "M.Tech"),
        ("OTHER", "Other"),
    ]

    name = models.CharField(max_length=150)
    abbreviation = models.CharField(max_length=30)
    description = models.TextField(blank=True)

    program = models.CharField(max_length=20, choices=PROGRAM_CHOICES)
    department = models.CharField(max_length=100)

    faculty_coordinator = models.ForeignKey(
        User,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="coordinated_associations"
    )

    logo = models.ImageField(
        upload_to="associations/",
        null=True,
        blank=True
    )

    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["program", "department", "name"]
        constraints = [
            models.UniqueConstraint(
                fields=["program", "department"],
                name="unique_program_department_association"
            )
        ]

    def __str__(self):
        return f"{self.abbreviation} - {self.department}"


class AssociationCommitteeMember(models.Model):
    DIVISION_CHOICES = [
        ("A", "Division A"),
        ("B", "Division B"),
    ]

    association = models.ForeignKey(
        Association,
        on_delete=models.CASCADE,
        related_name="committee_members"
    )

    student = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name="association_positions"
    )

    position = models.CharField(max_length=100)
    academic_year = models.CharField(max_length=9)

    study_year = models.PositiveSmallIntegerField()
    division = models.CharField(
        max_length=1,
        choices=DIVISION_CHOICES,
        blank=True
    )

    appointed_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["position", "study_year", "division"]

    def __str__(self):
        return f"{self.student.username} - {self.position} ({self.academic_year})"


class AssociationAnnouncement(models.Model):
    association = models.ForeignKey(
        Association,
        on_delete=models.CASCADE,
        related_name="announcements"
    )

    title = models.CharField(max_length=200)
    content = models.TextField()

    published_by = models.ForeignKey(
        User,
        on_delete=models.SET_NULL,
        null=True,
        related_name="association_announcements"
    )

    published_at = models.DateTimeField(auto_now_add=True)
    is_published = models.BooleanField(default=True)

    class Meta:
        ordering = ["-published_at"]

    def __str__(self):
        return f"{self.association.abbreviation}: {self.title}"


class AssociationFeeNotice(models.Model):
    association = models.ForeignKey(
        Association,
        on_delete=models.CASCADE,
        related_name="fee_notices"
    )

    academic_year = models.CharField(max_length=9)
    title = models.CharField(max_length=200)
    amount = models.DecimalField(
        max_digits=8,
        decimal_places=2,
        null=True,
        blank=True
    )

    due_date = models.DateField(null=True, blank=True)
    instructions = models.TextField(blank=True)

    published_by = models.ForeignKey(
        User,
        on_delete=models.SET_NULL,
        null=True,
        related_name="association_fee_notices"
    )

    published_at = models.DateTimeField(auto_now_add=True)
    is_published = models.BooleanField(default=True)

    class Meta:
        ordering = ["-published_at"]

    def __str__(self):
        return f"{self.association.abbreviation} - {self.academic_year} Fee Notice"
