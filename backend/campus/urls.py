
from django.urls import path

from .views import (
    ResourceQuizView,
    SubjectListCreateView,
    SubjectDetailView,
    AnnouncementListView,
    CreateAnnouncementView,
    EventListView,
    MyRegistrationsView,
    RegisterForEventView,
    CancelRegistrationView,
    ExaminationListView,
    ResourceListView,
    ResourceCreateView,
    ResourceDetailView,
    ResourceSummarizeView,
    AssignmentSubmissionView,
    MyAssignmentSubmissionsView,
    AssignmentSubmissionsView,
    AssociationListView,
    AssociationCommitteeView,
    AssociationAnnouncementListView,
    AssociationFeeNoticeListView,
    CreateAssociationAnnouncementView,
    CreateAssociationFeeNoticeView,
    AIChatView,
)

urlpatterns = [
    path(
        "subjects/",
        SubjectListCreateView.as_view(),
        name="subject-list-create",
    ),
    path(
        "subjects/<int:pk>/",
        SubjectDetailView.as_view(),
        name="subject-detail",
    ),

    path(
        "examinations/",
        ExaminationListView.as_view(),
        name="examination-list",
    ),
    path(
        "announcements/",
        AnnouncementListView.as_view(),
        name="announcement-list",
    ),

path(
    "announcements/create/",
    CreateAnnouncementView.as_view(),
    name="announcement-create",
),
    path(
        "events/",
        EventListView.as_view(),
        name="event-list",
    ),
    path(
        "events/<int:event_id>/register/",
        RegisterForEventView.as_view(),
        name="event-register",
    ),
    path(
        "registrations/mine/",
        MyRegistrationsView.as_view(),
        name="my-registrations",
    ),
    path(
        "registrations/<int:registration_id>/cancel/",
        CancelRegistrationView.as_view(),
        name="cancel-registration",
    ),
    path(
        "resources/",
        ResourceListView.as_view(),
        name="resource-list",
    ),

    path(
    "resources/create/",
    ResourceCreateView.as_view(),
    name="resource-create",
),

    path(
    "resources/<int:pk>/",
    ResourceDetailView.as_view(),
    name="resource-detail",
),

    path(
    "resources/<int:pk>/summarize/",
    ResourceSummarizeView.as_view(),
    name="resource-summarize",
),

    path(
    "resources/<int:pk>/quiz/",
    ResourceQuizView.as_view(),
    name="resource-quiz",
),

    path(
        "assignments/<int:assignment_id>/submit/",
        AssignmentSubmissionView.as_view(),
        name="assignment-submit",
    ),

    path(
    "assignments/my-submissions/",
    MyAssignmentSubmissionsView.as_view(),
    name="my-assignment-submissions",
),
    path(
    "assignments/<int:assignment_id>/submissions/",
    AssignmentSubmissionsView.as_view(),
    name="assignment-submissions",
),

    path(
        "associations/",
        AssociationListView.as_view(), 
        name="association-list",
    ),

path(
    "associations/<int:association_id>/committee/",
    AssociationCommitteeView.as_view(),
    name="association-committee",
),

path(
    "associations/<int:association_id>/announcements/",
    AssociationAnnouncementListView.as_view(),
    name="association-announcements",
),

path(
    "associations/<int:association_id>/announcements/create/",
    CreateAssociationAnnouncementView.as_view(),
    name="association-announcement-create",
),

path(
    "associations/<int:association_id>/fee-notices/",
    AssociationFeeNoticeListView.as_view(),
    name="association-fee-notices",
),

path(
    "associations/<int:association_id>/fee-notices/create/",
    CreateAssociationFeeNoticeView.as_view(),
    name="association-fee-notice-create",
),

    path(
        "ai/chat/",
        AIChatView.as_view(),
        name="ai-chat",
    ),
]
