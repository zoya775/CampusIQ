# Generated for the CampusIQ examination schedule module.
import django.db.models.deletion
from django.conf import settings
from django.db import migrations, models


class Migration(migrations.Migration):
    dependencies = [
        ("campus", "0003_eventregistration"),
        migrations.swappable_dependency(settings.AUTH_USER_MODEL),
    ]

    operations = [
        migrations.CreateModel(
            name="Examination",
            fields=[
                ("id", models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name="ID")),
                ("title", models.CharField(max_length=200)),
                ("subject", models.CharField(max_length=150)),
                ("exam_type", models.CharField(choices=[("internal", "Internal Assessment"), ("midterm", "Mid-term Examination"), ("practical", "Practical Examination"), ("semester", "Semester Examination"), ("other", "Other")], default="semester", max_length=20)),
                ("exam_date", models.DateField()),
                ("start_time", models.TimeField()),
                ("end_time", models.TimeField()),
                ("venue", models.CharField(blank=True, max_length=200)),
                ("instructions", models.TextField(blank=True)),
                ("department", models.CharField(blank=True, max_length=100)),
                ("program", models.CharField(blank=True, max_length=20)),
                ("study_year", models.PositiveSmallIntegerField(blank=True, null=True)),
                ("semester", models.PositiveSmallIntegerField(blank=True, null=True)),
                ("created_at", models.DateTimeField(auto_now_add=True)),
                ("created_by", models.ForeignKey(blank=True, null=True, on_delete=django.db.models.deletion.SET_NULL, related_name="campus_examinations", to=settings.AUTH_USER_MODEL)),
            ],
            options={"ordering": ["exam_date", "start_time"]},
        ),
    ]
