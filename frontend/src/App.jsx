import { useEffect, useState } from "react";
import "./App.css";
import AIChat from "./AIChat";
import {
  login,
  getMyProfile,
  updateMyProfile,
  getSubjects,
  createSubject,
  updateSubject,
  getAnnouncements,
  createAnnouncement,
  getEvents,
  registerForEvent,
  getMyRegistrations,
  cancelRegistration,
  getExaminations,
  getResources,
  uploadResource,
  updateResource,
  deleteResource,
  summarizeResource,
  generateResourceQuiz,
  submitAssignment,
  getMyAssignmentSubmissions,
  getMyAssignmentSubmission,
  getAssignmentSubmissions,
  getAssociations,
  getAssociationCommittee,
  getAssociationAnnouncements,
  createAssociationAnnouncement,
  getAssociationFeeNotices,
  getAdminUsers,
  updateAdminUser,
  createAdminUser,
} from "./api";

const menuItems = [
  "Dashboard",
  "AI Campus Assistant",
  "Announcements",
  "Events & Competitions",
  "Examinations",
  "Notes & Resources",
  "Student Associations",
  "Admin Panel",
  "My Profile",
];

function formatDate(value, includeTime = true) {
  if (!value) return "Not specified";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Not specified";
  return includeTime ? date.toLocaleString() : date.toLocaleDateString();
}

function App() {
  const [token, setToken] = useState(
    () => sessionStorage.getItem("campus_token") || ""
  );
  const [profile, setProfile] = useState(null);
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [profileForm, setProfileForm] = useState({});
  const [profileSaving, setProfileSaving] = useState(false);
  const [profileMessage, setProfileMessage] = useState("");
  const [profileError, setProfileError] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [activePage, setActivePage] = useState("Dashboard");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Admin Panel - Dashboard Navigation
  const [adminSection, setAdminSection] = useState("dashboard");
  // Admin Panel - Subject Management
  const [subjects, setSubjects] = useState([]);
  const [subjectSearch, setSubjectSearch] = useState("");
  const [subjectDepartmentFilter, setSubjectDepartmentFilter] = useState("all");
  const [subjectProgramFilter, setSubjectProgramFilter] = useState("all");
  const [subjectYearFilter, setSubjectYearFilter] = useState("all");
  const [subjectSemesterFilter, setSubjectSemesterFilter] = useState("all");
  const [subjectStatusFilter, setSubjectStatusFilter] = useState("all");
  const [subjectsLoading, setSubjectsLoading] = useState(false);
  const [subjectsError, setSubjectsError] = useState("");
  const [subjectMessage, setSubjectMessage] = useState("");
  const [showSubjectForm, setShowSubjectForm] = useState(false);
  const [editingSubject, setEditingSubject] = useState(null);
  const [subjectSaving, setSubjectSaving] = useState(false);

  const [subjectForm, setSubjectForm] = useState({
    name: "",
    code: "",
    department: "",
    program: "BTECH",
    study_year: 1,
    semester: 1,
    is_active: true,
  });

  // Admin Panel - User Management
const [adminUsers, setAdminUsers] = useState([]);
const [usersSearch, setUsersSearch] = useState("");
const [usersRoleFilter, setUsersRoleFilter] = useState("all");
const [usersDepartmentFilter, setUsersDepartmentFilter] = useState("all");
const [usersLoading, setUsersLoading] = useState(false);
const [usersError, setUsersError] = useState("");
const [usersMessage, setUsersMessage] = useState("");
const [editingUser, setEditingUser] = useState(null);
const [userSaving, setUserSaving] = useState(false);
const [showNewUserForm, setShowNewUserForm] = useState(false);

const [newUserForm, setNewUserForm] = useState({
  username: "",
  password: "",
  first_name: "",
  last_name: "",
  email: "",
  role: "student",
  department: "",
  program: "BTECH",
  study_year: 1,
  semester: 1,
  admission_year: "",
  expected_graduation_year: "",
});

  const [announcements, setAnnouncements] = useState([]);
  const [announcementsLoading, setAnnouncementsLoading] = useState(false);
  const [announcementsError, setAnnouncementsError] = useState("");
  const [showAnnouncementForm, setShowAnnouncementForm] = useState(false);
  const [announcementSaving, setAnnouncementSaving] = useState(false);
  const [announcementMessage, setAnnouncementMessage] = useState("");
  const [announcementFormError, setAnnouncementFormError] = useState("");

  const [announcementForm, setAnnouncementForm] = useState({
          title: "",
          content: "",
          category: "general",
          audience: "all",
          department: "",
          program: "",
          study_year: "",
        });
  const [associationAnnouncementForm, setAssociationAnnouncementForm] =
  useState({
    title: "",
    content: "",
  });

  const [associationAnnouncementSaving, setAssociationAnnouncementSaving] =
  useState(false);

  const [associationAnnouncementError, setAssociationAnnouncementError] =
  useState("");

  const [associationAnnouncementMessage, setAssociationAnnouncementMessage] =
  useState("");

  const [events, setEvents] = useState([]);
  const [registrations, setRegistrations] = useState([]);
  const [eventsView, setEventsView] = useState("upcoming");
  const [eventsLoading, setEventsLoading] = useState(false);
          const [eventsError, setEventsError] = useState("");
          const [eventActionMessage, setEventActionMessage] = useState("");
          const [eventActionLoading, setEventActionLoading] = useState(false);

          const [examinations, setExaminations] = useState([]);
          const [examView, setExamView] = useState("upcoming");
          const [examsLoading, setExamsLoading] = useState(false);
          const [examsError, setExamsError] = useState("");

          const [resources, setResources] = useState([]);
          const [resourcesLoading, setResourcesLoading] = useState(false);
          const [resourcesError, setResourcesError] = useState("");
          const [resourceSearch, setResourceSearch] = useState("");
          const [resourceCategory, setResourceCategory] = useState("");
          const [resourceSubjectFilter, setResourceSubjectFilter] = useState("");
          const [showResourceCategories, setShowResourceCategories] = useState(true);
          const [resourceUploadLoading, setResourceUploadLoading] = useState(false);
          const [resourceUploadMessage, setResourceUploadMessage] = useState("");
          const [resourceUploadError, setResourceUploadError] = useState("");
          const [selectedResource, setSelectedResource] = useState(null);
          const [editingResource, setEditingResource] = useState(null);
          const [resourceDeleteLoading, setResourceDeleteLoading] = useState(null);
          const [resourceActionError, setResourceActionError] = useState("");
          const [resourceSummaries, setResourceSummaries] = useState({});
          const [resourceSummaryLoading, setResourceSummaryLoading] = useState(null);
          const [resourceSummaryErrors, setResourceSummaryErrors] = useState({});
          const [showResourceForm, setShowResourceForm] = useState(false);
          // AI Quiz Generator
          const [resourceQuizzes, setResourceQuizzes] = useState({});
          const [resourceQuizLoading, setResourceQuizLoading] = useState(null);
          const [resourceQuizErrors, setResourceQuizErrors] = useState({});
          const [quizSettings, setQuizSettings] = useState({});
          const [quizAnswers, setQuizAnswers] = useState({});
          const [quizSubmitted, setQuizSubmitted] = useState({});

          // Assignment Submission Management

        const [mySubmissions, setMySubmissions] = useState([]);
        const [selectedAssignment, setSelectedAssignment] = useState(null);
        const [assignmentSubmissions, setAssignmentSubmissions] = useState([]);
        const [assignmentSubmissionLoading, setAssignmentSubmissionLoading] =
          useState(false);
        const [assignmentSubmissionError, setAssignmentSubmissionError] =
          useState("");
        const [assignmentSubmissionMessage, setAssignmentSubmissionMessage] =
          useState("");
        const [assignmentUploadLoading, setAssignmentUploadLoading] =
          useState(false);
          

          // Student Associations
        const [association, setAssociation] = useState(null);
        const [committeeMembers, setCommitteeMembers] = useState([]);
        const [associationAnnouncements, setAssociationAnnouncements] = useState([]);
        const [feeNotices, setFeeNotices] = useState([]);
        const [
          showAssociationAnnouncementForm,
          setShowAssociationAnnouncementForm,
        ] = useState(false);
        const [associationLoading, setAssociationLoading] = useState(false);
        const [associationError, setAssociationError] = useState("");

  // Admin Panel - Load Subjects
useEffect(() => {
  if (
    !token ||
    activePage !== "Admin Panel" ||
    profile?.role !== "admin"
  ) {
    return undefined;
  }

  let cancelled = false;

  async function loadSubjects() {
    setSubjectsLoading(true);
    setSubjectsError("");

    try {
      const data = await getSubjects(token);

      if (!cancelled) {
        setSubjects(
          Array.isArray(data) ? data : data.results ?? []
        );
      }
    } catch (err) {
      if (!cancelled) {
        setSubjectsError(
          err.message || "Could not load subjects."
        );
      }
    } finally {
      if (!cancelled) {
        setSubjectsLoading(false);
      }
    }
  }

  loadSubjects();

  return () => {
    cancelled = true;
  };
}, [token, activePage, profile]);

// Load users for Admin Panel
useEffect(() => {
  if (
    !token ||
    activePage !== "Admin Panel" ||
    profile?.role !== "admin"
  ) {
    return;
  }

  const loadUsers = async () => {
    try {
      setUsersLoading(true);
      setUsersError("");

      const data = await getAdminUsers(
        token,
        usersSearch,
        usersRoleFilter,
        usersDepartmentFilter
      );

      setAdminUsers(data);
    } catch (error) {
      setUsersError(error.message || "Could not load users.");
    } finally {
      setUsersLoading(false);
    }
  };

  loadUsers();
}, [
  token,
  activePage,
  profile,
  usersSearch,
  usersRoleFilter,
  usersDepartmentFilter,
]);

  useEffect(() => {
    if (!token) {
      setProfile(null);
      return undefined;
    }

    let cancelled = false;

    async function loadProfile() {
      try {
        const data = await getMyProfile(token);
        if (!cancelled) {
          setProfile(data);
          setError("");
        }
      } catch (err) {
        sessionStorage.removeItem("campus_token");
        if (!cancelled) {
          setToken("");
          setProfile(null);
          setError(
            err.message ||
              "Your session expired or your profile could not be loaded. Please log in again."
          );
        }
      }
    }

    loadProfile();

    return () => {
      cancelled = true;
    };
  }, [token]);

  //Announcements
  useEffect(() => {
    if (!token || activePage !== "Announcements") return undefined;

    let cancelled = false;

    async function loadAnnouncements() {
      setAnnouncementsLoading(true);
      setAnnouncementsError("");

      try {
        const data = await getAnnouncements(token);
        if (!cancelled) {
          setAnnouncements(Array.isArray(data) ? data : data.results ?? []);
        }
      } catch (err) {
        if (!cancelled) {
          setAnnouncementsError(err.message || "Could not load announcements.");
        }
      } finally {
        if (!cancelled) setAnnouncementsLoading(false);
      }
    }

    loadAnnouncements();

    return () => {
      cancelled = true;
    };
  }, [token, activePage]);

//EVENTS AND COMPETITIONS
  useEffect(() => {
    if (!token || activePage !== "Events & Competitions") return undefined;

    let cancelled = false;

    async function loadEventsAndRegistrations() {
      setEventsLoading(true);
      setEventsError("");
      setEventActionMessage("");

      try {
        const eventPromise =
          eventsView === "mine" ? Promise.resolve([]) : getEvents(token, eventsView);
        const [eventData, registrationData] = await Promise.all([
          eventPromise,
          getMyRegistrations(token),
        ]);

        if (!cancelled) {
          setEvents(Array.isArray(eventData) ? eventData : eventData.results ?? []);
          setRegistrations(
            Array.isArray(registrationData)
              ? registrationData
              : registrationData.results ?? []
          );
        }
      } catch (err) {
        if (!cancelled) {
          setEventsError(err.message || "Could not load events.");
        }
      } finally {
        if (!cancelled) setEventsLoading(false);
      }
    }

    loadEventsAndRegistrations();

    return () => {
      cancelled = true;
    };
  }, [token, activePage, eventsView]);

  //Examinations
  useEffect(() => {
    if (!token || activePage !== "Examinations") return undefined;

    let cancelled = false;
    async function loadExaminations() {
      setExamsLoading(true);
      setExamsError("");
      try {
        const data = await getExaminations(token, examView);
        if (!cancelled) setExaminations(Array.isArray(data) ? data : data.results ?? []);
      } catch (err) {
        if (!cancelled) setExamsError(err.message || "Could not load examinations.");
      } finally {
        if (!cancelled) setExamsLoading(false);
      }
    }
    loadExaminations();
    return () => { cancelled = true; };
  }, [token, activePage, examView]);

  //Notes & Resources
  useEffect(() => {
  if (!token || activePage !== "Notes & Resources") {
    return undefined;
  }

  let cancelled = false;

  // Load resources whenever the search query or category filter changes.
  async function loadResources() {
    setResourcesLoading(true);
    setResourcesError("");

    try {
      const data = await getResources(
      token,
      resourceSearch,
      resourceCategory,
      resourceSubjectFilter
    );

      if (!cancelled) {
        setResources(
          Array.isArray(data) ? data : data.results ?? []
        );
      }
    } catch (err) {
      if (!cancelled) {
        setResourcesError(
          err.message || "Could not load resources."
        );
      }
    } finally {
      if (!cancelled) {
        setResourcesLoading(false);
      }
    }
  }

  loadResources();

  return () => {
    cancelled = true;
  };
}, [token, activePage, resourceSearch, resourceCategory,resourceSubjectFilter]);

useEffect(() => {
  if (activePage !== "Notes & Resources") return;

  async function loadResourceSubjects() {
    try {
      const data = await getSubjects(token);
      setSubjects(Array.isArray(data) ? data : data.results ?? []);
    } catch (error) {
      console.error("Could not load subjects:", error);
    }
  }

  loadResourceSubjects();
}, [token, activePage]);

// Load the student's assignment submissions
useEffect(() => {
  if (
    !token ||
    activePage !== "Notes & Resources" ||
    profile?.role !== "student"
  ) {
    return undefined;
  }

  let cancelled = false;

  async function loadMySubmissions() {
    setAssignmentSubmissionLoading(true);
    setAssignmentSubmissionError("");

    try {
      const data = await getMyAssignmentSubmissions(token);

      if (!cancelled) {
        setMySubmissions(
          Array.isArray(data) ? data : data.results ?? []
        );
      }
    } catch (err) {
      if (!cancelled) {
        setAssignmentSubmissionError(
          err.message || "Could not load your assignment submissions."
        );
      }
    } finally {
      if (!cancelled) {
        setAssignmentSubmissionLoading(false);
      }
    }
  }

  loadMySubmissions();

  return () => {
    cancelled = true;
  };
}, [token, activePage, profile?.role]);

//Student Associations
  useEffect(() => {
  if (
  !token ||
  (activePage !== "Student Associations" &&
    activePage !== "Announcements")
) 
{
  return undefined;
}

  let cancelled = false;

  async function loadAssociationData() {
    setAssociationLoading(true);
    setAssociationError("");

    try {
      // First, find the association belonging to this student.
      const associationData = await getAssociations(token);

      const associationList = Array.isArray(associationData)
        ? associationData
        : associationData.results ?? [];

      if (associationList.length === 0) {
        if (!cancelled) {
          setAssociation(null);
          setCommitteeMembers([]);
          setAssociationAnnouncements([]);
          setFeeNotices([]);
        }
        return;
      }

      const studentAssociation = associationList[0];

      // Then fetch the association's related information.
      const [committeeData, announcementData, feeData] =
        await Promise.all([
          getAssociationCommittee(token, studentAssociation.id),
          getAssociationAnnouncements(token, studentAssociation.id),
          getAssociationFeeNotices(token, studentAssociation.id),
        ]);

      if (!cancelled) {
        setAssociation(studentAssociation);
        setCommitteeMembers(
          Array.isArray(committeeData) ? committeeData : committeeData.results ?? []
        );
        setAssociationAnnouncements(
          Array.isArray(announcementData)
            ? announcementData
            : announcementData.results ?? []
        );
        setFeeNotices(
          Array.isArray(feeData) ? feeData : feeData.results ?? []
        );
      }
    } catch (err) {
      if (!cancelled) {
        setAssociationError(
          err.message || "Could not load association information."
        );
      }
    } finally {
      if (!cancelled) {
        setAssociationLoading(false);
      }
    }
  }

  loadAssociationData();

  return () => {
    cancelled = true;
  };
}, [token, activePage]);


// Resource management functions
async function handleResourceUpload(event) {
  event.preventDefault();

  setResourceUploadLoading(true);
  setResourceUploadMessage("");
  setResourceUploadError("");

  const form = event.currentTarget;
  const formData = new FormData(form);
  ["study_year", "semester"].forEach((field) => {
  if (formData.get(field) === "") {
    formData.delete(field);
  }
});

  // Faculty uploads are automatically assigned to their department.
  if (profile.role === "faculty") {
    formData.set("department", profile.department);
  }

  try {
    await uploadResource(token, formData);

    setResourceUploadMessage("Resource uploaded successfully!");

    form.reset();

    const data = await getResources(
      token,
      resourceSearch,
      resourceCategory
    );

    setResources(Array.isArray(data) ? data : data.results ?? []);

  } catch (err) {
    setResourceUploadError(
      err.message || "Could not upload resource."
    );
  } finally {
    setResourceUploadLoading(false);
  }
}

async function handleResourceDelete(resourceId) {
  const confirmed = window.confirm(
    "Are you sure you want to delete this resource?"
  );

  if (!confirmed) return;

  setResourceDeleteLoading(resourceId);
  setResourceActionError("");

  try {
    await deleteResource(token, resourceId);

    setResources((previousResources) =>
      previousResources.filter(
        (resource) => resource.id !== resourceId
      )
    );
  } catch (err) {
    setResourceActionError(
      err.message || "Could not delete resource."
    );
  } finally {
    setResourceDeleteLoading(null);
  }
}

async function handleResourceUpdate(event) {
  event.preventDefault();

  const form = event.currentTarget;
  const formData = new FormData(form);

  ["study_year", "semester"].forEach((field) => {
    if (formData.get(field) === "") {
      formData.delete(field);
    }
  });

  if (profile.role === "faculty") {
    formData.set("department", profile.department);
  }

  setResourceActionError("");

  try {
    const updatedResource = await updateResource(
      token,
      editingResource.id,
      formData
    );

    setResources((previousResources) =>
      previousResources.map((resource) =>
        resource.id === updatedResource.id
          ? updatedResource
          : resource
      )
    );

    setEditingResource(null);
  } catch (err) {
    setResourceActionError(
      err.message || "Could not update resource."
    );
  }
}

async function handleResourceSummarize(resourceId) {
  setResourceSummaryLoading(resourceId);

  setResourceSummaryErrors((previous) => ({
    ...previous,
    [resourceId]: "",
  }));

  try {
    const data = await summarizeResource(token, resourceId);

    setResourceSummaries((previous) => ({
      ...previous,
      [resourceId]: data.summary,
    }));
  } catch (error) {
    setResourceSummaryErrors((previous) => ({
      ...previous,
      [resourceId]:
        error.message || "Could not generate summary.",
    }));
  } finally {
    setResourceSummaryLoading(null);
  }
}

async function handleGenerateResourceQuiz(resourceId) {
  setResourceQuizLoading(resourceId);

  setResourceQuizErrors((previous) => ({
    ...previous,
    [resourceId]: "",
  }));

  try {
    const settings = quizSettings[resourceId] || {};

    const data = await generateResourceQuiz(
      token,
      resourceId,
      settings.numQuestions || 5,
      settings.difficulty || "medium"
    );

    setResourceQuizzes((previous) => ({
      ...previous,
      [resourceId]: data,
    }));

    setQuizAnswers((previous) => ({
      ...previous,
      [resourceId]: {},
    }));

    setQuizSubmitted((previous) => ({
      ...previous,
      [resourceId]: false,
    }));
  } catch (error) {
    setResourceQuizErrors((previous) => ({
      ...previous,
      [resourceId]:
        error.message || "Could not generate quiz.",
    }));
  } finally {
    setResourceQuizLoading(null);
  }
}

// Submit an assignment as a student
async function handleAssignmentSubmit(event, assignmentId) {
  event.preventDefault();

  const file = event.target.elements.assignmentFile.files[0];

  if (!file) {
    setAssignmentSubmissionError("Please select a file before submitting.");
    return;
  }

  const formData = new FormData();
  formData.append("file", file);

  setAssignmentUploadLoading(true);
  setAssignmentSubmissionError("");
  setAssignmentSubmissionMessage("");

  try {
    const data = await submitAssignment(token, assignmentId, formData);

    // Update the student's submissions list
    setMySubmissions((previous) => [
      ...previous.filter(
        (submission) => submission.assignment !== assignmentId
      ),
      data,
    ]);

    setAssignmentSubmissionMessage("Assignment submitted successfully!");

    // Clear the selected file
    event.target.reset();
  } catch (err) {
    setAssignmentSubmissionError(
      err.message || "Could not submit the assignment."
    );
  } finally {
    setAssignmentUploadLoading(false);
  }
}

// View submissions for a particular assignment (faculty/admin)
async function handleViewAssignmentSubmissions(resource) {
  setSelectedAssignment(resource);
  setAssignmentSubmissions([]);
  setAssignmentSubmissionError("");
  setAssignmentSubmissionMessage("");
  setAssignmentSubmissionLoading(true);

  try {
    const data = await getAssignmentSubmissions(token, resource.id);

setAssignmentSubmissions(
  Array.isArray(data.students)
    ? data.students
    : []
);
  } catch (err) {
    setAssignmentSubmissionError(
      err.message || "Could not load student submissions."
    );
  } finally {
    setAssignmentSubmissionLoading(false);
  }
}

// Authentication functions
  async function handleLogin(event) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const data = await login(username.trim(), password);
      sessionStorage.setItem("campus_token", data.token);
      setProfile(null);
      setToken(data.token);
      setPassword("");
      setActivePage("Dashboard");
    } catch (err) {
      setError(err.message || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  // Logout function
  function handleLogout() {
    sessionStorage.removeItem("campus_token");
    setToken("");
    setProfile(null);
    setPassword("");
    setActivePage("Dashboard");
    setError("");
    setAnnouncements([]);
    setEvents([]);
    setRegistrations([]);
    setEditingResource(null);
    setSelectedResource(null);
    setResources([]);
    setResourceActionError("");
    setResourceUploadError("");
    setResourceUploadMessage("");
  }

  async function handleProfileSave(event) {
  event.preventDefault();

  setProfileSaving(true);
  setProfileMessage("");
  setProfileError("");

  const updatedData = {
    ...profileForm,
    study_year: profileForm.study_year === "" ? null : Number(profileForm.study_year),
    semester: profileForm.semester === "" ? null : Number(profileForm.semester),
    admission_year: profileForm.admission_year === "" ? null : Number(profileForm.admission_year),
    expected_graduation_year:
      profileForm.expected_graduation_year === ""
        ? null
        : Number(profileForm.expected_graduation_year),
  };

  try {
    const updatedProfile = await updateMyProfile(token, updatedData);

    setProfile(updatedProfile);
    setProfileForm(updatedProfile);
    setIsEditingProfile(false);
    setProfileMessage("Your profile has been updated successfully.");
  } catch (err) {
    setProfileError(err.message || "Could not update your profile.");
  } finally {
    setProfileSaving(false);
  }
}

  function startEditingProfile() {
  setProfileForm({
    first_name: profile.first_name || "",
    last_name: profile.last_name || "",
    email: profile.email || "",
    department: profile.department || "",
    program: profile.program || "",
    study_year: profile.study_year || "",
    semester: profile.semester || "",
    admission_year: profile.admission_year || "",
    expected_graduation_year: profile.expected_graduation_year || "",
  });

  setProfileMessage("");
  setProfileError("");
  setIsEditingProfile(true);
}

  async function refreshEventData() {
    const [eventData, registrationData] = await Promise.all([
      eventsView === "mine" ? Promise.resolve([]) : getEvents(token, eventsView),
      getMyRegistrations(token),
    ]);
    setEvents(Array.isArray(eventData) ? eventData : eventData.results ?? []);
    setRegistrations(
      Array.isArray(registrationData)
        ? registrationData
        : registrationData.results ?? []
    );
  }

  async function handleEventRegistration(eventId) {
    setEventActionLoading(true);
    setEventActionMessage("");
    setEventsError("");

    try {
      await registerForEvent(token, eventId);
      setEventActionMessage("Registration successful!");
      await refreshEventData();
    } catch (err) {
      setEventsError(err.message || "Could not register for this event.");
    } finally {
      setEventActionLoading(false);
    }
  }

  async function handleCancelRegistration(registrationId) {
    setEventActionLoading(true);
    setEventActionMessage("");
    setEventsError("");

    try {
      await cancelRegistration(token, registrationId);
      setEventActionMessage("Registration cancelled.");
      await refreshEventData();
    } catch (err) {
      setEventsError(err.message || "Could not cancel this registration.");
    } finally {
      setEventActionLoading(false);
    }
  }

  if (!token) {
    return (
      <div className="login-page">
        <div className="login-card">
          <div className="login-brand-icon">C</div>
          <p className="login-eyebrow">CAMPUS INTELLIGENCE PLATFORM</p>
          <h1>Welcome back</h1>
          <p className="login-description">
            Sign in to access your campus workspace.
          </p>

          <form onSubmit={handleLogin}>
            <label htmlFor="username">Username</label>
            <input
              id="username"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              autoComplete="username"
              required
            />

            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete="current-password"
              required
            />

            {error && <p className="error-message">{error}</p>}

            <button className="login-button" disabled={loading}>
              {loading ? "Signing in..." : "Sign in"}
            </button>
          </form>

          <p className="login-footer">
            Use the test account created in Django Admin.
          </p>
        </div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="loading-page">
        <p>{error || "Loading your campus profile..."}</p>
      </div>
    );
  }

  const displayName =
    [profile.first_name, profile.last_name].filter(Boolean).join(" ") ||
    profile.username;

    //Render Dashboard

function renderDashboard() {
  const isFaculty = profile?.role === "faculty";
  const isAdmin = profile?.role === "admin";
  const isStudent = profile?.role === "student";

  const workspaceLabel = isFaculty
    ? "FACULTY WORKSPACE"
    : isAdmin
      ? "ADMINISTRATOR WORKSPACE"
      : "STUDENT WORKSPACE";

  const serviceDetails = {
    "AI Campus Assistant": {
      icon: "✦",
      description: "Get instant answers to your campus questions.",
    },
    Announcements: {
      icon: "📢",
      description: "Stay updated with important campus news.",
    },
    "Events & Competitions": {
      icon: "🎯",
      description: "Discover events, activities and competitions.",
    },
    Examinations: {
      icon: "📚",
      description: "Access examination schedules and information.",
    },
    "Notes & Resources": {
      icon: "📂",
      description: "Explore notes, study materials and resources.",
    },
    "Student Associations": {
      icon: "👥",
      description: "Connect with campus associations and activities.",
    },
    "My Profile": {
      icon: "👤",
      description: "View and manage your personal information.",
    },
    "Admin Panel": {
      icon: "⚙️",
      description: "Manage campus operations and information.",
    },
  };

  return (
    <div className="dashboard-home">

      <section className="dashboard-hero">
        <div className="dashboard-hero-content">
          <span className="dashboard-welcome-label">
            {workspaceLabel}
          </span>

          <h1>Welcome back, {displayName}!</h1>

          <p>
            Your campus, your resources, your opportunities.
            Everything you need, all in one place.
          </p>

          <button
            className="dashboard-ai-button"
            onClick={() => setActivePage("AI Campus Assistant")}
          >
            ✦ Explore AI Campus Assistant →
          </button>
        </div>

        <div className="dashboard-hero-decoration">
          <div className="hero-orbit orbit-one"></div>
          <div className="hero-orbit orbit-two"></div>
          <div className="hero-center-icon">✦</div>
          <span className="hero-floating-icon">📚</span>
          <span className="hero-floating-icon">🎓</span>
        </div>
      </section>

      <section className="dashboard-profile">
        <div className="dashboard-profile-icon">
          {isFaculty ? "👨‍🏫" : isAdmin ? "⚙️" : "🎓"}
        </div>

        <div className="dashboard-profile-info">
          <h3>
            {isFaculty
              ? "Faculty Profile"
              : isAdmin
                ? "Administrator Profile"
                : "Your Academic Profile"}
          </h3>

          <p>
            {isAdmin
              ? "CampusIQ Administrator"
              : `${profile.department || "Department not set"} · ${
                  profile.program || "Program not set"
                }`}
          </p>

          {isStudent && (
            <p>
              {profile.study_year
                ? `Year ${profile.study_year}`
                : "Study year not set"}
              {profile.semester
                ? ` · Semester ${profile.semester}`
                : ""}
            </p>
          )}
        </div>

        <span className="dashboard-profile-badge">
          {profile?.role?.toUpperCase()}
        </span>
      </section>

      <div className="dashboard-section-heading">
        <div>
          <span className="dashboard-section-label">
            EXPLORE CAMPUSIQ
          </span>
          <h2>Your Campus Services</h2>
          <p>Everything you need to stay connected and productive.</p>
        </div>
      </div>

      <div className="service-grid dashboard-service-grid">
        {menuItems
          .filter((item) => item !== "Dashboard")
          .filter((item) => item !== "Admin Panel" || isAdmin)
          .map((item) => {
            const details = serviceDetails[item] || {
              icon: "✦",
              description: "Explore this campus service.",
            };

            return (
              <button
                className="service-card dashboard-service-card"
                key={item}
                onClick={() => setActivePage(item)}
              >
                <div className="service-card-icon">
                  {details.icon}
                </div>

                <h3>{item}</h3>

                <p>{details.description}</p>

                <span className="service-card-link">
                  Explore module <span>→</span>
                </span>
              </button>
            );
          })}
      </div>

    </div>
  );
}


function renderMyProfile() {
  const isFaculty = profile?.role === "faculty";
  const isAdmin = profile?.role === "admin";
  const isStudent = profile?.role === "student";
  return (
    <section className="profile-page">
      <p className="eyebrow">ACCOUNT SETTINGS</p>
      <h1>My Profile</h1>
      <p className="subtitle">
        View and manage your personal and academic information.
      </p>

      {profileMessage && (
        <p className="event-success-message">{profileMessage}</p>
      )}

      {profileError && (
        <p className="error-message">{profileError}</p>
      )}

      {!isEditingProfile ? (
        <>
          <div className="profile-banner">
            <div>
              <h2>{displayName}</h2>
              <p>{profile.email || "No email added"}</p>
              <p>
                {profile.role} · {profile.department || "Department not set"}
              </p>
            </div>
          </div>

          <div className="profile-details">
            <h2>Personal Information</h2>
            <p><strong>Username:</strong> {profile.username}</p>
            <p><strong>First name:</strong> {profile.first_name || "Not set"}</p>
            <p><strong>Last name:</strong> {profile.last_name || "Not set"}</p>
            <p><strong>Email:</strong> {profile.email || "Not set"}</p>

            {!isAdmin && (
              <>
                <h2>Academic Information</h2>
                <p><strong>Department:</strong> {profile.department || "Not set"}</p>
                <p><strong>Program:</strong> {profile.program || "Not set"}</p>

                {isStudent && (
                  <>
                    <p><strong>Study year:</strong> {profile.study_year || "Not set"}</p>
                    <p><strong>Semester:</strong> {profile.semester || "Not set"}</p>
                    <p><strong>Admission year:</strong> {profile.admission_year || "Not set"}</p>
                    <p>
                      <strong>Expected graduation:</strong>{" "}
                      {profile.expected_graduation_year || "Not set"}
                    </p>
                  </>
                )}
              </>
            )}

           {isFaculty && (
            <>
              <h2>Subjects Taught</h2>

              {profile.subject_details?.length > 0 ? (
                <ul>
                  {profile.subject_details.map((subject) => (
                    <li key={subject.id}>
                      {subject.name} ({subject.code})
                    </li>
                  ))}
                </ul>
              ) : (
                <p>No subjects assigned yet.</p>
              )}
            </>
          )}   
                    </div>

          <button
            className="login-button"
            onClick={startEditingProfile}
          >
            Edit Profile
          </button>
        </>
      ) : (
        <form className="profile-form" onSubmit={handleProfileSave}>
          <h2>Personal Information</h2>

          <label>Username</label>
          <input value={profile.username} disabled />

          <label>First Name</label>
          <input
            value={profileForm.first_name}
            onChange={(e) =>
              setProfileForm({ ...profileForm, first_name: e.target.value })
            }
          />

          <label>Last Name</label>
          <input
            value={profileForm.last_name}
            onChange={(e) =>
              setProfileForm({ ...profileForm, last_name: e.target.value })
            }
          />

          <label>Email</label>
          <input
            type="email"
            value={profileForm.email}
            onChange={(e) =>
              setProfileForm({ ...profileForm, email: e.target.value })
            }
          />

          <h2>Academic Information</h2>

          <label>Department</label>
          <input
            value={profileForm.department}
            onChange={(e) =>
              setProfileForm({ ...profileForm, department: e.target.value })
            }
          />

          <label>Program</label>
          <select
            value={profileForm.program}
            onChange={(e) =>
              setProfileForm({ ...profileForm, program: e.target.value })
            }
          >
            <option value="">Select program</option>
            <option value="BTECH">B.Tech</option>
            <option value="DIPLOMA">Diploma</option>
            <option value="MTECH">M.Tech</option>
            <option value="OTHER">Other</option>
          </select>

          {[
            ["study_year", "Study Year"],
            ["semester", "Semester"],
            ["admission_year", "Admission Year"],
            ["expected_graduation_year", "Expected Graduation Year"],
          ].map(([field, label]) => (
            <div key={field}>
              <label>{label}</label>
              <input
                type="number"
                value={profileForm[field]}
                onChange={(e) =>
                  setProfileForm({
                    ...profileForm,
                    [field]: e.target.value,
                  })
                }
              />
            </div>
          ))}

          <label>Account Role</label>
          <input value={profile.role} disabled />

          <div className="profile-actions">
            <button
              type="submit"
              className="login-button"
              disabled={profileSaving}
            >
              {profileSaving ? "Saving..." : "Save Changes"}
            </button>

            <button
              type="button"
              className="event-action-button"
              onClick={() => {
                setIsEditingProfile(false);
                setProfileError("");
                setProfileMessage("");
              }}
            >
              Cancel
            </button>
          </div>
        </form>
      )}
    </section>
  );
}

async function handleCreateAnnouncement(e) {
  e.preventDefault();

  setAnnouncementSaving(true);
  setAnnouncementMessage("");
  setAnnouncementFormError("");

  try {
    await createAnnouncement(token, {
      ...announcementForm,
      study_year: announcementForm.study_year
        ? Number(announcementForm.study_year)
        : null,
    });

    setAnnouncementMessage("Announcement published successfully!");

    setAnnouncementForm({
      title: "",
      content: "",
      category: "general",
      audience: "all",
      department: "",
      program: "",
      study_year: "",
    });

    setShowAnnouncementForm(false);

    const data = await getAnnouncements(token);
    setAnnouncements(Array.isArray(data) ? data : data.results ?? []);

  } catch (err) {
    setAnnouncementFormError(
      err.message || "Could not publish announcement."
    );
  } finally {
    setAnnouncementSaving(false);
  }
}
async function handleCreateAssociationAnnouncement(e) {
  e.preventDefault();

  if (!association?.id) {
    setAssociationAnnouncementError("Your association could not be found.");
    return;
  }

  setAssociationAnnouncementSaving(true);
  setAssociationAnnouncementError("");
  setAssociationAnnouncementMessage("");

  try {
    await createAssociationAnnouncement(
      token,
      association.id,
      associationAnnouncementForm
    );

    setAssociationAnnouncementMessage(
      "Association announcement published successfully!"
    );

    setAssociationAnnouncementForm({
      title: "",
      content: "",
    });

    setShowAssociationAnnouncementForm(false);

    const data = await getAssociationAnnouncements(token, association.id);
    setAssociationAnnouncements(data);
  } catch (err) {
    setAssociationAnnouncementError(
      err.message || "Could not publish association announcement."
    );
  } finally {
    setAssociationAnnouncementSaving(false);
  }
}

const isAssociationCommitteeMember = committeeMembers.some(
  (member) => Number(member.student) === Number(profile?.user_id)
);
console.log("Logged-in profile:", profile);
console.log("Committee members:", committeeMembers);
console.log("Is committee member:", isAssociationCommitteeMember);

  function renderAnnouncements() {
    return (
      <section className="announcements-page">
        <p className="eyebrow">CAMPUS UPDATES</p>
        <h1>Announcements</h1>
        <p className="subtitle">
          Important notices and updates for your campus.
        </p>

        {["faculty", "admin"].includes(profile?.role) && (
  <div className="announcement-create-section">

    <button
      className="announcement-action-btn"
      onClick={() => setShowAnnouncementForm(!showAnnouncementForm)}
    >
      {showAnnouncementForm ? "Cancel" : "+ Create Announcement"}
    </button>

    {showAnnouncementForm && (
      <form
        className="announcement-form"
        onSubmit={handleCreateAnnouncement}
      >
        <h2>Create Announcement</h2>

        <input
          type="text"
          placeholder="Announcement title"
          value={announcementForm.title}
          onChange={(e) =>
            setAnnouncementForm({
              ...announcementForm,
              title: e.target.value,
            })
          }
          required
        />

        <textarea
          placeholder="Write your announcement..."
          value={announcementForm.content}
          onChange={(e) =>
            setAnnouncementForm({
              ...announcementForm,
              content: e.target.value,
            })
          }
          required
        />

        <select
          value={announcementForm.category}
          onChange={(e) =>
            setAnnouncementForm({
              ...announcementForm,
              category: e.target.value,
            })
          }
        >
          <option value="general">General</option>
          <option value="academic">Academic</option>
          <option value="examination">Examination</option>
          <option value="event">Event</option>
          <option value="association">Student Association</option>
          <option value="placement">Placement</option>
        </select>

        <select
          value={announcementForm.audience}
          onChange={(e) =>
            setAnnouncementForm({
              ...announcementForm,
              audience: e.target.value,
            })
          }
        >
          <option value="all">Everyone</option>
          <option value="department">Specific Department</option>
          <option value="program">Specific Program</option>
          <option value="year">Specific Study Year</option>
        </select>

        {announcementForm.audience === "department" && (
          <input
            placeholder="Department"
            value={announcementForm.department}
            onChange={(e) =>
              setAnnouncementForm({
                ...announcementForm,
                department: e.target.value,
              })
            }
            required
          />
        )}

        {announcementForm.audience === "program" && (
          <input
            placeholder="Program (e.g. BTECH)"
            value={announcementForm.program}
            onChange={(e) =>
              setAnnouncementForm({
                ...announcementForm,
                program: e.target.value,
              })
            }
            required
          />
        )}

        {announcementForm.audience === "year" && (
          <input
            type="number"
            min="1"
            max="6"
            placeholder="Study year"
            value={announcementForm.study_year}
            onChange={(e) =>
              setAnnouncementForm({
                ...announcementForm,
                study_year: e.target.value,
              })
            }
            required
          />
        )}

        {announcementFormError && (
          <p className="error-message">{announcementFormError}</p>
        )}

        <button type="submit" disabled={announcementSaving}>
          {announcementSaving ? "Publishing..." : "Publish Announcement"}
        </button>
      </form>
    )}

    {announcementMessage && (
      <p className="success-message">{announcementMessage}</p>
    )}
  </div>
)}

        {announcementsLoading && <p>Loading announcements...</p>}

        {announcementsError && (
          <p className="error-message">{announcementsError}</p>
        )}

        {!announcementsLoading &&
          !announcementsError &&
          announcements.length === 0 && (
            <div className="module-placeholder">
              <h3>No announcements yet</h3>
              <p>
                There are no published announcements available for your
                academic profile.
              </p>
            </div>
          )}

        {!announcementsLoading && !announcementsError && (
          <div className="announcement-list">
            {announcements.map((announcement) => (
              <article className="announcement-card" key={announcement.id}>
                <div className="announcement-card-top">
                  <span className="announcement-category">
                    {announcement.category || "General"}
                  </span>
                  <span className="announcement-date">
                    {formatDate(
                      announcement.published_at || announcement.created_at,
                      false
                    )}
                  </span>
                </div>
                <h2>{announcement.title}</h2>
                <p>{announcement.content}</p>
                <div className="announcement-author">
                  Posted by {announcement.created_by_name || "Campus administration"}
                </div>
              </article>
            ))}
          </div>
        )}

        {association && (
  <section className="association-announcements-section">
    <h2>Student Association Updates</h2>
    <p className="subtitle">
      News and announcements from your student association.
    </p>
    {isAssociationCommitteeMember && (
  <button
  type="button"
  className="announcement-action-btn association-action-btn"
  onClick={() => setShowAssociationAnnouncementForm((prev) => !prev)}
>
    {showAssociationAnnouncementForm
      ? "Cancel"
      : "Publish Association Announcement"}
  </button>
)}

{isAssociationCommitteeMember && showAssociationAnnouncementForm && (
  <form
    className="announcement-form association-announcement-form"
    onSubmit={handleCreateAssociationAnnouncement}
  >
    <h2>Publish an Association Update</h2>

    <input
      type="text"
      placeholder="Announcement title"
      value={associationAnnouncementForm.title}
      onChange={(e) =>
        setAssociationAnnouncementForm((prev) => ({
          ...prev,
          title: e.target.value,
        }))
      }
      required
    />

    <textarea
      placeholder="Write your announcement..."
      value={associationAnnouncementForm.content}
      onChange={(e) =>
        setAssociationAnnouncementForm((prev) => ({
          ...prev,
          content: e.target.value,
        }))
      }
      required
    />

    {associationAnnouncementError && (
      <p className="error-message">{associationAnnouncementError}</p>
    )}

    <button type="submit" disabled={associationAnnouncementSaving}>
      {associationAnnouncementSaving
        ? "Publishing..."
        : "Publish Announcement"}
    </button>
  </form>
)}

{associationAnnouncementMessage && (
  <p className="success-message">
    {associationAnnouncementMessage}
  </p>
)}

    {associationAnnouncements.length > 0 ? (
  <div className="announcement-list">
    {associationAnnouncements.map((announcement) => (
      <article
        className="announcement-card association-announcement-card"
        key={`association-${announcement.id}`}
      >
        <div className="announcement-card-top">
          <span className="announcement-category">
            Student Association
          </span>
          <span className="announcement-date">
            {formatDate(announcement.published_at, false)}
          </span>
        </div>

        <h2>{announcement.title}</h2>
        <p>{announcement.content}</p>

        <div className="announcement-author">
          Posted by {announcement.published_by_name || "Association Committee"}
        </div>
      </article>
    ))}
  </div>
) : (
  <p>No association announcements have been published yet.</p>
)}
  </section>
)}
      </section>
    );
  }

  function renderEvents() {
    const activeRegistrations = registrations.filter(
      (registration) => registration.status === "registered"
    );

    return (
      <section className="events-page">
        <p className="eyebrow">CAMPUS ACTIVITIES</p>
        <h1>Events &amp; Competitions</h1>
        <p className="subtitle">
          Discover campus events and manage your registrations.
        </p>

        <div className="events-tabs">
          <button
            className={eventsView === "upcoming" ? "tab-active" : ""}
            onClick={() => setEventsView("upcoming")}
          >
            Upcoming Events
          </button>
          <button
            className={eventsView === "past" ? "tab-active" : ""}
            onClick={() => setEventsView("past")}
          >
            Past Events
          </button>
                {profile?.role !== "admin" && (
        <button
          className={eventsView === "mine" ? "tab-active" : ""}
          onClick={() => setEventsView("mine")}
        >
          My Registrations
        </button>
      )}
              </div>

        {eventsLoading && <p>Loading events...</p>}
        {eventsError && <p className="error-message">{eventsError}</p>}
        {eventActionMessage && (
          <p className="event-success-message">{eventActionMessage}</p>
        )}

        {!eventsLoading && !eventsError && (
          <div className="event-list">
            {eventsView === "mine" ? (
              activeRegistrations.length === 0 ? (
                <div className="module-placeholder">
                  <h3>No active registrations</h3>
                  <p>Register for an upcoming event to see it here.</p>
                </div>
              ) : (
                activeRegistrations.map((registration) => (
                  <article className="event-card" key={registration.id}>
                    <h2>{registration.event_title || "Campus event"}</h2>
                    <p>Status: Registered</p>
                    <button
                      className="event-action-button"
                      disabled={eventActionLoading}
                      onClick={() => handleCancelRegistration(registration.id)}
                    >
                      {eventActionLoading
                        ? "Please wait..."
                        : "Cancel registration"}
                    </button>
                  </article>
                ))
              )
            ) : events.length === 0 ? (
              <div className="module-placeholder">
                <h3>No events found</h3>
                <p>There are currently no events in this category.</p>
              </div>
            ) : (
              events.map((event) => {
                const isRegistered = Boolean(event.is_registered);
                const isFull =
                  event.capacity !== null &&
                  event.capacity !== undefined &&
                  event.registered_count >= event.capacity;

                return (
                  <article className="event-card" key={event.id}>
                    <div className="event-card-header">
                      <span className="announcement-category">
                        {event.status || "Event"}
                      </span>
                      <span className="announcement-date">
                        {formatDate(event.start_datetime)}
                      </span>
                    </div>

                    <h2>{event.title}</h2>
                    <p>{event.description}</p>

                    <div className="event-details">
                      <span>Venue: {event.venue || "Not specified"}</span>
                      <span>Ends: {formatDate(event.end_datetime)}</span>
                      <span>
                        Participants: {event.registered_count ?? 0}
                        {event.capacity !== null && event.capacity !== undefined
                          ? ` / ${event.capacity}`
                          : ""}
                      </span>
                    </div>

                    {event.registration_deadline && (
                      <p className="announcement-date">
                        Registration deadline:{" "}
                        {formatDate(event.registration_deadline)}
                      </p>
                    )}

                    {eventsView === "upcoming" &&
                      (isRegistered ? (
                        <span className="event-registered-label">
                          You're registered
                        </span>
                      ) : isFull ? (
                        <span className="event-registered-label">
                          Event full
                        </span>
                      ) : (
                        <button
                          className="event-action-button"
                          disabled={eventActionLoading}
                          onClick={() => handleEventRegistration(event.id)}
                        >
                          {eventActionLoading ? "Please wait..." : "Register"}
                        </button>
                      ))}
                  </article>
                );
              })
            )}
          </div>
        )}
      </section>
    );
  }

  function renderExaminations() {
    return (
      <section className="examinations-page">
        <p className="eyebrow">ACADEMIC SCHEDULE</p>
        <h1>Examinations</h1>
        <p className="subtitle">View your examination timetable, venues and important instructions.</p>

        <div className="events-tabs">
          <button className={examView === "upcoming" ? "tab-active" : ""} onClick={() => setExamView("upcoming")}>Upcoming Exams</button>
          <button className={examView === "past" ? "tab-active" : ""} onClick={() => setExamView("past")}>Past Exams</button>
        </div>

        {examsLoading && <p>Loading examination schedule...</p>}
        {examsError && <p className="error-message">{examsError}</p>}
        {!examsLoading && !examsError && examinations.length === 0 && (
          <div className="module-placeholder">
            <h3>No examinations scheduled</h3>
            <p>There are no {examView} examinations available for your academic profile.</p>
            <p>Examination records published by the faculty or administration will appear here.</p>
          </div>
        )}
        {!examsLoading && !examsError && examinations.length > 0 && (
          <div className="exam-list">
            {examinations.map((exam) => (
              <article className="exam-card" key={exam.id}>
                <div className="exam-card-top">
                  <span className="announcement-category">{(exam.exam_type || "Examination").replaceAll("_", " ")}</span>
                  <span className="exam-date">{new Date(`${exam.exam_date}T00:00:00`).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" })}</span>
                </div>
                <h2>{exam.subject}</h2>
                <p className="exam-title">{exam.title}</p>
                <div className="event-details">
                  <span>Time: {exam.start_time?.slice(0, 5)} – {exam.end_time?.slice(0, 5)}</span>
                  <span>Venue: {exam.venue || "To be announced"}</span>
                  {exam.semester && <span>Semester: {exam.semester}</span>}
                </div>
                {exam.instructions && <p className="exam-instructions">{exam.instructions}</p>}
              </article>
            ))}
          </div>
        )}
      </section>
    );
  }

function renderResourceCategories() {
  const categories = [
    {
      value: "notes",
      label: "Lecture Notes",
      description: "Access lecture notes and study materials.",
    },
    {
      value: "reference",
      label: "Reference Material",
      description: "Explore additional learning resources.",
    },
    {
      value: "presentation",
      label: "Presentations",
      description: "View subject presentations and slides.",
    },
    {
      value: "question_paper",
      label: "Question Papers",
      description: "Access previous question papers.",
    },
    {
      value: "assignment",
      label: "Assignments",
      description: "View assignments and manage submissions.",
    },
    {
      value: "timetables",
      label: "Timetables",
      description: "Find examination and academic timetables.",
    },
    {
      value: "other",
      label: "Other Resources",
      description: "Explore other campus learning materials.",
    },
  ];

  return (
    <>
      <p className="eyebrow">ACADEMIC RESOURCES</p>
      <h1>Notes & Resources</h1>
      <p className="subtitle">
        Browse learning materials by category.
      </p>

      <div className="service-grid">
        {categories.map((category) => (
          <button
            className="service-card"
            key={category.value}
            onClick={() => {
              setResourceCategory(category.value);
              setResourceSearch("");
              setResourceSubjectFilter("");
              setShowResourceCategories(false);
              setSelectedResource(null);
              setEditingResource(null);
              setSelectedAssignment(null);
            }}
          >
            <h3>{category.label}</h3>
            <p>{category.description}</p>
            <span>Explore →</span>
          </button>
        ))}
      </div>
    </>
  );
}

function renderResources() {
  const categoryTitles = {
  notes: "Lecture Notes",
  reference: "Reference Material",
  presentation: "Presentations",
  question_paper: "Question Papers",
  assignment: "Assignments",
  timetables: "Timetables",
  other: "Other Resources",
};

const currentCategoryTitle =
  categoryTitles[resourceCategory] || "Resources";

  const categories = [
    { value: "", label: "All Categories" },
    { value: "notes", label: "Lecture Notes" },
    { value: "presentation", label: "Presentations" },
    { value: "question_paper", label: "Question Papers" },
    { value: "reference", label: "Reference Material" },
    { value: "assignment", label: "Assignments" },
    { value: "timetables", label: "Timetables" },
    { value: "other", label: "Other" },
  ];

  return (
    <section className="resources-page">
      
      <p className="eyebrow">ACADEMIC MATERIALS</p>

      <h1>{currentCategoryTitle}</h1>

      <p className="subtitle">
        Access lecture notes, presentations, question papers
        and other study materials.
      </p>

      

<div className="resource-filters">
  <input
    type="text"
    placeholder={`Search ${currentCategoryTitle.toLowerCase()}...`}
    value={resourceSearch}
    onChange={(event) => setResourceSearch(event.target.value)}
  />

  <select
    value={resourceSubjectFilter}
    onChange={(event) => setResourceSubjectFilter(event.target.value)}
  >
    <option value="">All My Subjects</option>

    {subjects.map((subject) => (
      <option key={subject.id} value={subject.name}>
        {subject.name} ({subject.code})
      </option>
    ))}
  </select>
</div>
                <button
            className="login-button back-button"
            onClick={() => {
              setShowResourceCategories(true);
              setResourceSearch("");
              setResourceSubjectFilter("");
              setResourceCategory("");
              setSelectedAssignment(null);
              setEditingResource(null);
            }}
          >
            ← Back to Categories
          </button>

      {(profile?.role === "faculty" || profile?.role === "admin") && (
        <div className="resource-upload-container">

          <button
            type="button"
            className="resource-add-button"
            onClick={() => setShowResourceForm(!showResourceForm)}
          >
            {showResourceForm ? "Cancel Upload" : "+ Add Resource"}
          </button>

          {showResourceForm && (
            <div className="resource-upload-section">
              <h3>Upload Resource</h3>

              <form onSubmit={handleResourceUpload}>
              <input
                type="text"
                name="title"
                placeholder="Resource title"
                required
              />


              <input
                type="text"
                name="subject"
                placeholder="Subject"
              />


              <textarea
                name="description"
                placeholder="Description"
              />


              <select name="category" defaultValue="notes">
                <option value="notes">Lecture Notes</option>
                <option value="presentation">Presentations</option>
                <option value="question_paper">Question Papers</option>
                <option value="reference">Reference Material</option>
                <option value="assignment">Assignments</option>
                <option value="timetables">Timetables</option>
                <option value="other">Other</option>
              </select>


              {profile.role === "admin" && (
                <input
                  type="text"
                  name="department"
                  placeholder="Department (leave blank for all departments)"
                />
              )}


              <select name="program" defaultValue="">
                <option value="">All Programs</option>
                <option value="BTECH">B.Tech</option>
                <option value="DIPLOMA">Diploma</option>
                <option value="MTECH">M.Tech</option>
                <option value="OTHER">Other</option>
              </select>


              <input
                type="number"
                name="study_year"
                placeholder="Study Year (optional)"
                min="1"
              />


              <input
                type="number"
                name="semester"
                placeholder="Semester (optional)"
                min="1"
              />


              <input type="file" name="file" required />


              {resourceUploadError && (
                <p className="error-message">{resourceUploadError}</p>
              )}


              {resourceUploadMessage && (
                <p className="success-message">{resourceUploadMessage}</p>
              )}


              <button type="submit" disabled={resourceUploadLoading}>
                {resourceUploadLoading ? "Uploading..." : "Upload Resource"}
              </button>
            </form>


            </div>
          )}

        </div>
      )}

 {(profile?.role === "faculty" || profile?.role === "admin") &&
  editingResource && (
  <div className="resource-edit-section">
    <h3>Edit Resource</h3>

    <form onSubmit={handleResourceUpdate}>
      <input
        type="text"
        name="title"
        defaultValue={editingResource.title}
        placeholder="Resource title"
        required
      />

      <input
        type="text"
        name="subject"
        defaultValue={editingResource.subject}
        placeholder="Subject"
      />

      <textarea
        name="description"
        defaultValue={editingResource.description}
        placeholder="Description"
      />

      <select
        name="category"
        defaultValue={editingResource.category}
      >
        <option value="notes">Lecture Notes</option>
        <option value="presentation">Presentations</option>
        <option value="question_paper">Question Papers</option>
        <option value="reference">Reference Material</option>
        <option value="assignment">Assignments</option>
        <option value="timetables">Timetables</option>
        <option value="other">Other</option>
      </select>

      {profile.role === "admin" && (
        <input
          type="text"
          name="department"
          defaultValue={editingResource.department}
          placeholder="Department (blank for all departments)"
        />
      )}

      <select
        name="program"
        defaultValue={editingResource.program || ""}
      >
        <option value="">All Programs</option>
        <option value="BTECH">B.Tech</option>
        <option value="DIPLOMA">Diploma</option>
        <option value="MTECH">M.Tech</option>
        <option value="OTHER">Other</option>
      </select>

      <input
        type="number"
        name="study_year"
        defaultValue={editingResource.study_year ?? ""}
        placeholder="Study Year (optional)"
        min="1"
      />

      <input
        type="number"
        name="semester"
        defaultValue={editingResource.semester ?? ""}
        placeholder="Semester (optional)"
        min="1"
      />

      <label>Replace file (optional)</label>
      <input type="file" name="file" />

      <button type="submit">Save Changes</button>

      <button
        type="button"
        onClick={() => {
          setEditingResource(null);
          setResourceActionError("");
        }}
      >
        Cancel
      </button>
    </form>
  </div>
)}

      
{resourceActionError && (
  <p className="error-message">{resourceActionError}</p>
)}

      {resourcesLoading && <p>Loading resources...</p>}

      {resourcesError && (
        <p className="error-message">{resourcesError}</p>
      )}

      {!resourcesLoading &&
        !resourcesError &&
        resources.length === 0 && (
          <div className="module-placeholder">
            <h3>No resources found</h3>
            <p>
              Study materials uploaded for your academic
              profile will appear here.
            </p>
          </div>
        )}

      {!resourcesLoading &&
        !resourcesError &&
        resources.length > 0 && (
          <div className="resource-list">
            { resources.map((resource) => (
              <article
                className="resource-card"
                key={resource.id}
              >
                <div className="resource-card-top">
                  <span className="announcement-category">
                    {resource.category.replaceAll("_", " ")}
                  </span>

                  <span className="announcement-date">
                    {formatDate(resource.uploaded_at, false)}
                  </span>
                </div>

                <h2>{resource.title}</h2>

                {resource.subject && (
                  <p className="resource-subject">
                    Subject: {resource.subject}
                  </p>
                )}

                {resource.description && (
                  <p>{resource.description}</p>
                )}

                <p className="resource-author">
                  Uploaded by:{" "}
                  {resource.uploaded_by_name || "Campus Administration"}
                </p>

                {resource.file_url && (
                          <button
                            className="resource-download-button"
                            onClick={() => setSelectedResource(resource)}
                >
                               View Resource →
                           </button>
                            )}

                  
                    
               </article>
         ))}
        </div>
      )}
    </section>
  );
 }

function renderResourceViewer() {
  if (!selectedResource) {
    return renderResources();
  }

  const fileUrl = selectedResource.file_url;
  const fileExtension = fileUrl.split("?")[0].split(".").pop().toLowerCase();

  const isPDF = fileExtension === "pdf";
  const isOfficeFile = ["pptx", "docx", "xlsx", "ppt", "doc", "xls"].includes(fileExtension);

  const isLocalServer =
    window.location.hostname === "localhost" ||
    window.location.hostname === "127.0.0.1";

  const officeViewerUrl = `https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(fileUrl)}`;

  return (
    <section className="resource-viewer-page">
      <div className="resource-viewer-header">
        <button
          className="login-button back-button"
          onClick={() => setSelectedResource(null)}
        >
          ← Back to Resources
        </button>

        <a
          className="resource-download-button"
          href={fileUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Download Resource ↓
        </a>
      </div>

      <p className="eyebrow">RESOURCE VIEWER</p>
      <h1>{selectedResource.title}</h1>

      <p className="resource-author">
        {selectedResource.subject
          ? `Subject: ${selectedResource.subject}`
          : "Academic Resource"}
      </p>

      {["faculty", "admin"].includes(profile?.role) && (
  <div className="resource-viewer-actions">
    <button
      type="button"
      className="resource-edit-button"
      onClick={() => {
        setSelectedResource(null);
        setEditingResource(selectedResource);
      }}
    >
      Edit Resource
    </button>

    <button
      type="button"
      className="resource-delete-button"
      onClick={() => handleResourceDelete(selectedResource.id)}
    >
      Delete Resource
    </button>
  </div>
)}

      {["notes", "reference", "presentation", "other"].includes(
  selectedResource.category
) && (
  <div className="resource-viewer-actions">
    <button
      type="button"
      className="resource-summarize-button"
      onClick={() => handleResourceSummarize(selectedResource.id)}
      disabled={resourceSummaryLoading === selectedResource.id}
    >
      {resourceSummaryLoading === selectedResource.id
        ? "Generating Summary..."
        : resourceSummaries[selectedResource.id]
          ? "Regenerate Summary"
          : "✨ Summarize with AI"}
    </button>

    {resourceSummaryErrors[selectedResource.id] && (
      <p className="error-message">
        {resourceSummaryErrors[selectedResource.id]}
      </p>
    )}

    {resourceSummaries[selectedResource.id] && (
      <div className="resource-ai-summary">
        <div className="resource-ai-summary-header">
          <h3>✨ AI Summary</h3>
          <button
            type="button"
            onClick={() =>
              setResourceSummaries((previous) => {
                const updated = { ...previous };
                delete updated[selectedResource.id];
                return updated;
              })
            }
          >
            Hide
          </button>
        </div>

        <div className="resource-ai-summary-content">
          {resourceSummaries[selectedResource.id]}
        </div>
      </div>
    )}
  </div>
)}

    {profile?.role === "student" &&
  ["notes", "reference", "presentation"].includes(
    selectedResource.category
  ) && (
  <div className="resource-quiz-generator">
    <h3>📝 Generate Practice Quiz</h3>

    <div className="quiz-settings">
      <label>
        Number of Questions
        <select
          value={quizSettings[selectedResource.id]?.numQuestions || 5}
          onChange={(e) =>
            setQuizSettings((previous) => ({
              ...previous,
              [selectedResource.id]: {
                ...previous[selectedResource.id],
                numQuestions: Number(e.target.value),
              },
            }))
          }
        >
          <option value={5}>5 Questions</option>
          <option value={10}>10 Questions</option>
          <option value={15}>15 Questions</option>
        </select>
      </label>

      <label>
        Difficulty
        <select
          value={quizSettings[selectedResource.id]?.difficulty || "medium"}
          onChange={(e) =>
            setQuizSettings((previous) => ({
              ...previous,
              [selectedResource.id]: {
                ...previous[selectedResource.id],
                difficulty: e.target.value,
              },
            }))
          }
        >
          <option value="easy">Easy</option>
          <option value="medium">Medium</option>
          <option value="hard">Hard</option>
        </select>
      </label>
    </div>

    <button
      type="button"
      className="resource-quiz-button"
      onClick={() => handleGenerateResourceQuiz(selectedResource.id)}
      disabled={resourceQuizLoading === selectedResource.id}
    >
      {resourceQuizLoading === selectedResource.id
        ? "Generating Quiz..."
        : "✨ Generate Quiz"}
    </button>

    {resourceQuizErrors[selectedResource.id] && (
      <p className="error-message">
        {resourceQuizErrors[selectedResource.id]}
      </p>
    )}
  </div>
)}

{resourceQuizzes[selectedResource.id] && (
  <div className="resource-quiz">
    <h3>
      {resourceQuizzes[selectedResource.id].resource_title} — Practice Quiz
    </h3>

    {resourceQuizzes[selectedResource.id].questions.map(
      (question, questionIndex) => (
        <div className="quiz-question" key={questionIndex}>
          <h4>
            {questionIndex + 1}. {question.question}
          </h4>

          <div className="quiz-options">
            {question.options.map((option, optionIndex) => (
              <label key={optionIndex} className="quiz-option">
                <input
                  type="radio"
                  name={`quiz-${selectedResource.id}-${questionIndex}`}
                  value={option}
                  checked={
                    quizAnswers[selectedResource.id]?.[questionIndex] === option
                  }
                  disabled={quizSubmitted[selectedResource.id]}
                  onChange={() =>
                    setQuizAnswers((previous) => ({
                      ...previous,
                      [selectedResource.id]: {
                        ...previous[selectedResource.id],
                        [questionIndex]: option,
                      },
                    }))
                  }
                />
                <span>{option}</span>
              </label>
            ))}
          </div>

          {quizSubmitted[selectedResource.id] && (
            <div className="quiz-feedback">
              <p>
                **Correct answer:** {question.correct_answer}
              </p>
              <p>{question.explanation}</p>
            </div>
          )}
        </div>
      )
    )}

    {!quizSubmitted[selectedResource.id] ? (
      <div className="quiz-submit-section">
        <button
          type="button"
          className="quiz-submit-button"
          disabled={resourceQuizzes[selectedResource.id].questions.some(
            (_, index) => !quizAnswers[selectedResource.id]?.[index]
          )}
          onClick={() =>
            setQuizSubmitted((previous) => ({
              ...previous,
              [selectedResource.id]: true,
            }))
          }
        >
          Submit Quiz
        </button>

        <p className="quiz-hint">
          Answer all questions before submitting.
        </p>
      </div>
    ) : (
      <div className="quiz-result">
        <h3>Quiz Completed!</h3>

        <h2>
          Your Score:{" "}
          {
            resourceQuizzes[selectedResource.id].questions.filter(
              (question, index) =>
                quizAnswers[selectedResource.id]?.[index] ===
                question.correct_answer
            ).length
          } / {resourceQuizzes[selectedResource.id].questions.length}
        </h2>

        <button
          type="button"
          onClick={() => {
            setQuizAnswers((previous) => ({
              ...previous,
              [selectedResource.id]: {},
            }));

            setQuizSubmitted((previous) => ({
              ...previous,
              [selectedResource.id]: false,
            }));
          }}
        >
          Retake Quiz
        </button>
      </div>
    )}
  </div>
)}

 {profile?.role === "student" &&
 selectedResource.category === "assignment" && (
  <div className="assignment-submission-section">
    <h3>Submit Assignment</h3>

    {(() => {
      const submission = mySubmissions.find(
        item =>
          Number(item.assignment) === Number(selectedResource.id)
      );

      return (
        <>
          {submission ? (
            <p className="assignment-submitted-status">
              Submitted on: {formatDate(submission.submitted_at, true)}
            </p>
          ) : (
            <p className="assignment-not-submitted-status">
              Not submitted yet
            </p>
          )}

          <form
            onSubmit={event =>
              handleAssignmentSubmit(event, selectedResource.id)
            }
          >
            <input
              type="file"
              name="assignmentFile"
              required
            />

            <button
              type="submit"
              className="resource-download-button"
              disabled={assignmentUploadLoading}
            >
              {assignmentUploadLoading
                ? "Submitting..."
                : submission
                  ? "Resubmit Assignment"
                  : "Upload Assignment"}
            </button>
          </form>
        </>
      );
    })()}
  </div>
)}


      <div className="document-preview">
        {isPDF ? (
  <object
    data={fileUrl}
    type="application/pdf"
    className="document-frame"
  >
    <p>
      PDF preview is unavailable.
      <a href={fileUrl} target="_blank" rel="noreferrer">
        Open PDF
      </a>
    </p>
  </object>
): isOfficeFile && !isLocalServer ? (
          <iframe
            src={officeViewerUrl}
            title={selectedResource.title}
            className="document-frame"
            allowFullScreen
          />
        ) : (
          <div className="module-placeholder">
            <h3>Preview unavailable</h3>
            <p>
              {isOfficeFile
                ? "PowerPoint, Word and Excel previews through Office Online require a publicly accessible file URL. Your local development server cannot provide that yet."
                : "This file format cannot currently be previewed inside CampusIQ."}
            </p>
            <a
              className="resource-download-button"
              href={fileUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open or Download File
            </a>
          </div>
        )}
      </div>
 

{profile?.role === "faculty" &&
 selectedResource.category === "assignment" && (
  <button
    type="button"
    className="resource-download-button"
    onClick={() =>
      handleViewAssignmentSubmissions(selectedResource)
    }
  >
    View Student Submissions
  </button>
)}

         {/* Faculty Assignment Submissions Viewer */}
{selectedAssignment && profile?.role === "faculty" && (
  <section className="assignment-submissions-panel">
    <div className="assignment-submissions-header">
      <div>
        <h2>Student Submissions</h2>
        <p>Assignment: {selectedAssignment.title}</p>
      </div>

      <button
        className="resource-download-button"
        onClick={() => {
          setSelectedAssignment(null);
          setAssignmentSubmissions([]);
          setAssignmentSubmissionError("");
        }}
      >
        Close Submissions
      </button>
    </div>

    {assignmentSubmissionLoading ? (
      <p>Loading student submissions...</p>
    ) : assignmentSubmissionError ? (
      <p className="error-message">
        {assignmentSubmissionError}
      </p>
    ) : assignmentSubmissions.length === 0 ? (
      <p>No students have submitted this assignment yet.</p>
    ) : (
      <div className="assignment-submissions-list">
        {assignmentSubmissions.map((student) => (
  <article
    className="assignment-submission-card"
    key={student.student_id}
  >
    <h3>{student.student_name}</h3>

    <p>Username: {student.username}</p>

    <p>
      Status: {student.status}
    </p>

    {student.submission ? (
      <>
        <p>
          Submitted on:{" "}
          {formatDate(student.submission.submitted_at, true)}
        </p>

        {student.submission.file_url && (
          <a
            href={student.submission.file_url}
            target="_blank"
            rel="noopener noreferrer"
            className="resource-download-button"
          >
            View Submitted File →
          </a>
        )}
      </>
    ) : (
      <p>Assignment not submitted yet.</p>
    )}
  </article>
))}
      </div>
    )}
  </section>
)}
    </section>
  );
}

function renderStudentAssociations() {
  if (associationLoading) {
    return (
      <section className="associations-page">
        <p>Loading association information...</p>
      </section>
    );
  }

  if (associationError) {
    return (
      <section className="associations-page">
        <p className="eyebrow">STUDENT COMMUNITY</p>
        <h1>Student Associations</h1>
        <p className="error-message">{associationError}</p>
      </section>
    );
  }

  if (!association) {
    return (
      <section className="associations-page">
        <p className="eyebrow">STUDENT COMMUNITY</p>
        <h1>Student Associations</h1>

        <div className="module-placeholder">
          <h3>No association found</h3>
          <p>
            There is currently no active association configured for your
            department and program. Please contact your faculty coordinator.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="associations-page">
      <p className="eyebrow">STUDENT COMMUNITY</p>

      <div className="association-banner">
        <div>
          <p className="association-label">YOUR ASSOCIATION</p>
          <h1>{association.abbreviation}</h1>
          <h2>{association.name}</h2>
          <p>
            {association.department} · {association.program}
          </p>
          {association.description && (
            <p className="association-description">
              {association.description}
            </p>
          )}
        </div>
      </div>

      {/* Committee Members */}
      <div className="association-section">
        <h2>Committee Members</h2>
        <p className="subtitle">
          Meet the student representatives of your association.
        </p>

        {committeeMembers.length === 0 ? (
          <div className="module-placeholder">
            No committee members have been added yet.
          </div>
        ) : (
          <div className="committee-grid">
            {committeeMembers.map((member) => (
              <article className="committee-card" key={member.id}>
                <div className="committee-avatar">
                  {(member.student_name || "S").charAt(0).toUpperCase()}
                </div>

                <h3>{member.student_name || "Student"}</h3>
                <p className="committee-position">{member.position}</p>

                <p className="committee-details">
                  Year {member.study_year}
                  {member.division ? ` · Division ${member.division}` : ""}
                </p>

                <p className="committee-details">
                  {member.academic_year}
                </p>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Association Announcements */}
      <div className="association-section">
        <h2>Association Announcements</h2>
        <p className="subtitle">
          Updates and notices published by your association.
        </p>

        {associationAnnouncements.length === 0 ? (
          <div className="module-placeholder">
            No association announcements have been published yet.
          </div>
        ) : (
          <div className="announcement-list">
            {associationAnnouncements.map((notice) => (
              <article className="announcement-card" key={notice.id}>
                <span className="announcement-date">
                  {formatDate(notice.published_at, false)}
                </span>

                <h2>{notice.title}</h2>
                <p>{notice.content}</p>

                <div className="announcement-author">
                  Posted by {notice.published_by_name || "Association Committee"}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Fee Notices */}
      <div className="association-section">
        <h2>Fee Notices</h2>
        <p className="subtitle">
          Important association fee collection information.
        </p>

        {feeNotices.length === 0 ? (
          <div className="module-placeholder">
            No fee notices have been published yet.
          </div>
        ) : (
          <div className="fee-notice-list">
            {feeNotices.map((notice) => (
              <article className="fee-notice-card" key={notice.id}>
                <h3>{notice.title}</h3>

                <div className="fee-notice-details">
                  <span>
                    Academic Year: {notice.academic_year}
                  </span>

                  {notice.amount !== null && notice.amount !== undefined && (
                    <span>Amount: ₹{notice.amount}</span>
                  )}

                  {notice.due_date && (
                    <span>
                      Due Date: {formatDate(notice.due_date, false)}
                    </span>
                  )}
                </div>

                {notice.instructions && <p>{notice.instructions}</p>}

                <p className="announcement-author">
                  Posted by {notice.published_by_name || "Association Committee"}
                </p>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

  function renderPlaceholder() {
    return (
      <div className="module-placeholder">
        <p className="eyebrow">CAMPUSIQ MODULE</p>
        <h1>{activePage}</h1>
        <p>
          This module is not implemented yet. 
        </p>
        <button
          className="login-button back-button"
          onClick={() => setActivePage("Dashboard")}
        >
          Back to dashboard
        </button>
      </div>
    );
  }

  
function resetSubjectForm() {
  setSubjectForm({
    name: "",
    code: "",
    department: "",
    program: "BTECH",
    study_year: 1,
    semester: 1,
    is_active: true,
  });

  setEditingSubject(null);
  setShowSubjectForm(false);
  setSubjectMessage("");
  setSubjectsError("");
}

function handleSubjectEdit(subject) {
  setEditingSubject(subject);

  setSubjectForm({
    name: subject.name,
    code: subject.code,
    department: subject.department,
    program: subject.program,
    study_year: subject.study_year,
    semester: subject.semester,
    is_active: subject.is_active,
  });

  setShowSubjectForm(true);
  setSubjectMessage("");
  setSubjectsError("");
}

async function handleSubjectSave(e) {
  e.preventDefault();

  setSubjectSaving(true);
  setSubjectsError("");
  setSubjectMessage("");

  try {
    const subjectData = {
      ...subjectForm,
      study_year: Number(subjectForm.study_year),
      semester: Number(subjectForm.semester),
    };

    if (editingSubject) {
      await updateSubject(token, editingSubject.id, subjectData);
      setSubjectMessage("Subject updated successfully.");
    } else {
      await createSubject(token, subjectData);
      setSubjectMessage("Subject created successfully.");
    }

    const updatedSubjects = await getSubjects(token);
    setSubjects(
      Array.isArray(updatedSubjects)
        ? updatedSubjects
        : updatedSubjects.results ?? []
    );

    resetSubjectForm();
    setSubjectMessage(
      editingSubject
        ? "Subject updated successfully."
        : "Subject created successfully."
    );
  } catch (err) {
    setSubjectsError(err.message || "Could not save subject.");
  } finally {
    setSubjectSaving(false);
  }
}

// Update an existing user account
const handleAdminUserSave = async (e) => {
  e.preventDefault();

  if (!editingUser) return;

  try {
    setUserSaving(true);
    setUsersError("");
    setUsersMessage("");

    const updatedUser = await updateAdminUser(
      token,
      editingUser.id,
      {
        first_name: editingUser.first_name,
        last_name: editingUser.last_name,
        email: editingUser.email,
        role: editingUser.role,
        department: editingUser.department,
        is_active: editingUser.is_active,
        program: editingUser.program,
        study_year: editingUser.study_year,
        semester: editingUser.semester,
        subjects: editingUser.subjects || [],
        admission_year: editingUser.admission_year || null,
        expected_graduation_year:
        editingUser.expected_graduation_year || null,
      }
    );

    setAdminUsers((previousUsers) =>
      previousUsers.map((user) =>
        user.id === updatedUser.id ? updatedUser : user
      )
    );

    setEditingUser(null);
    setUsersMessage("User account updated successfully.");
  } catch (error) {
    setUsersError(error.message || "Could not update user.");
  } finally {
    setUserSaving(false);
  }
};


// Create a new user account
const handleAdminUserCreate = async (e) => {
  e.preventDefault();

  try {
    setUserSaving(true);
    setUsersError("");
    setUsersMessage("");

    const newUser = await createAdminUser(token, newUserForm);

    setAdminUsers((previousUsers) => [
      newUser,
      ...previousUsers,
    ]);

    setNewUserForm({
  username: "",
  password: "",
  first_name: "",
  last_name: "",
  email: "",
  role: "student",
  department: "Computer Science And Engineering",
  subjects: [],
  program: "BTECH",
  study_year: 1,
  semester: 1,
  admission_year: "",
  expected_graduation_year: "",
});

    setShowNewUserForm(false);
    setUsersMessage("New user account created successfully.");
  } catch (error) {
    setUsersError(error.message || "Could not create user.");
  } finally {
    setUserSaving(false);
  }
};

function renderAdminPanel() {
  const filteredSubjects = subjects.filter((subject) => {
  const search = subjectSearch.toLowerCase();

  const matchesSearch =
    subject.name.toLowerCase().includes(search) ||
    subject.code.toLowerCase().includes(search);

  const matchesDepartment =
    subjectDepartmentFilter === "all" ||
    subject.department === subjectDepartmentFilter;

  const matchesProgram =
    subjectProgramFilter === "all" ||
    subject.program === subjectProgramFilter;

  const matchesYear =
    subjectYearFilter === "all" ||
    String(subject.study_year) === subjectYearFilter;

  const matchesSemester =
    subjectSemesterFilter === "all" ||
    String(subject.semester) === subjectSemesterFilter;

  const matchesStatus =
    subjectStatusFilter === "all" ||
    (subjectStatusFilter === "active" && subject.is_active) ||
    (subjectStatusFilter === "inactive" && !subject.is_active);

  return (
    matchesSearch &&
    matchesDepartment &&
    matchesProgram &&
    matchesYear &&
    matchesSemester &&
    matchesStatus
  );
});

  const activeCount = subjects.filter(
    (subject) => subject.is_active
  ).length;

  return (
    <section className="profile-page">
      <p className="eyebrow">CAMPUS ADMINISTRATION</p>

      <h1>Admin Panel</h1>

      <p className="subtitle">
        Manage campus information, academic subjects, and services.
      </p>

{adminSection === "dashboard" && (
  <div className="admin-dashboard-grid">
    <button
      className="admin-dashboard-card"
      onClick={() => setAdminSection("subjects")}
    >
      <h3>Subject Management</h3>
      <p>Add, edit, and manage academic subjects.</p>
    </button>

    <button
      className="admin-dashboard-card"
      onClick={() => setAdminSection("users")}
    >
      <h3>User Management</h3>
      <p>Create accounts and manage students and faculty.</p>
    </button>
  </div>
)}

      {adminSection === "subjects" && (
        <>

                <div className="admin-section-header">
          <button
            className="admin-back-button"
            onClick={() => setAdminSection("dashboard")}
          >
            ← Back to Dashboard
          </button>
          <h2>Subject Management</h2>
        </div>

      <div className="profile-details admin-content-card">

        <p>
          Manage the academic subject catalogue available to students
          and faculty.
        </p>

        <div className="profile-actions">
          <div>
            <h3>{subjects.length}</h3>
            <p>Total Subjects</p>
          </div>

          <div>
            <h3>{activeCount}</h3>
            <p>Active Subjects</p>
          </div>

          <div>
            <h3>{subjects.length - activeCount}</h3>
            <p>Inactive Subjects</p>
          </div>
        </div>

        {subjectMessage && (
          <p className="event-success-message">
            {subjectMessage}
          </p>
        )}

        {subjectsError && (
          <p className="error-message">
            {subjectsError}
          </p>
        )}

      <div className="subject-toolbar">
   
  <button
    className="login-button"
    onClick={() => {
      setEditingSubject(null);
      setSubjectForm({
        name: "",
        code: "",
        department: "",
        program: "BTECH",
        study_year: 1,
        semester: 1,
        is_active: true,
      });
      setShowSubjectForm(true);
      setSubjectsError("");
      setSubjectMessage("");
    }}
  >
    + Add Subject
  </button>
</div>

<div className="subject-filters">
  <select
    value={subjectDepartmentFilter}
    onChange={(e) => setSubjectDepartmentFilter(e.target.value)}
  >
    <option value="all">All Departments</option>
    {[...new Set(subjects.map((s) => s.department))].sort().map((department) => (
      <option key={department} value={department}>{department}</option>
    ))}
  </select>

  <select
    value={subjectProgramFilter}
    onChange={(e) => setSubjectProgramFilter(e.target.value)}
  >
    <option value="all">All Programs</option>
    <option value="BTECH">B.Tech</option>
    <option value="DIPLOMA">Diploma</option>
    <option value="MTECH">M.Tech</option>
    <option value="MBA">MBA</option>
    <option value="OTHER">Other</option>
  </select>

  <select
    value={subjectYearFilter}
    onChange={(e) => setSubjectYearFilter(e.target.value)}
  >
    <option value="all">All Years</option>
    {[1, 2, 3, 4].map((year) => (
      <option key={year} value={String(year)}>Year {year}</option>
    ))}
  </select>

  <select
    value={subjectSemesterFilter}
    onChange={(e) => setSubjectSemesterFilter(e.target.value)}
  >
    <option value="all">All Semesters</option>
    {[1, 2, 3, 4, 5, 6, 7, 8].map((semester) => (
      <option key={semester} value={String(semester)}>
        Semester {semester}
      </option>
    ))}
  </select>

  <select
    value={subjectStatusFilter}
    onChange={(e) => setSubjectStatusFilter(e.target.value)}
  >
    <option value="all">All Statuses</option>
    <option value="active">Active</option>
    <option value="inactive">Inactive</option>
  </select>
</div>

{showSubjectForm && (
  <form className="profile-form subject-form" onSubmit={handleSubjectSave}>
    <h2>{editingSubject ? "Edit Subject" : "Add New Subject"}</h2>

    <label>Subject Name</label>
    <input
      value={subjectForm.name}
      onChange={(e) =>
        setSubjectForm({ ...subjectForm, name: e.target.value })
      }
      required
    />

    <label>Subject Code</label>
    <input
      value={subjectForm.code}
      onChange={(e) =>
        setSubjectForm({ ...subjectForm, code: e.target.value })
      }
      required
    />

    <label>Department</label>
    <input
      value={subjectForm.department}
      onChange={(e) =>
        setSubjectForm({ ...subjectForm, department: e.target.value })
      }
      required
    />

    <label>Program</label>
    <select
      value={subjectForm.program}
      onChange={(e) =>
        setSubjectForm({ ...subjectForm, program: e.target.value })
      }
    >
      <option value="BTECH">B.Tech</option>
      <option value="DIPLOMA">Diploma</option>
      <option value="MTECH">M.Tech</option>
      <option value="MBA">MBA</option>
      <option value="OTHER">Other</option>
    </select>

    <label>Study Year</label>
    <input
      type="number"
      min="1"
      value={subjectForm.study_year}
      onChange={(e) =>
        setSubjectForm({ ...subjectForm, study_year: e.target.value })
      }
      required
    />

    <label>Semester</label>
    <input
      type="number"
      min="1"
      value={subjectForm.semester}
      onChange={(e) =>
        setSubjectForm({ ...subjectForm, semester: e.target.value })
      }
      required
    />

    <label>
      <input
        type="checkbox"
        checked={subjectForm.is_active}
        onChange={(e) =>
          setSubjectForm({ ...subjectForm, is_active: e.target.checked })
        }
      />
      Active Subject
    </label>

    <div className="profile-actions">
      <button
        type="submit"
        className="login-button"
        disabled={subjectSaving}
      >
        {subjectSaving
          ? "Saving..."
          : editingSubject
            ? "Save Changes"
            : "Create Subject"}
      </button>

      <button
        type="button"
        className="event-action-button"
        onClick={resetSubjectForm}
        disabled={subjectSaving}
      >
        Cancel
      </button>
    </div>
  </form>
)}

<div className="subject-catalogue-heading">
  <h2>Subject Catalogue</h2>
  <p>{filteredSubjects.length} subject(s) found</p>
</div>

{subjectsLoading ? (
  <p>Loading subjects...</p>
) : filteredSubjects.length === 0 ? (
  <p>No subjects match your filters.</p>
) : (
  <div className="subject-grid">
    {filteredSubjects.map((subject) => (
      <div key={subject.id} className="subject-card">
        <div className="subject-card-header">
          <span className="subject-code">{subject.code}</span>
          <span className={`subject-status ${subject.is_active ? "active" : "inactive"}`}>
            {subject.is_active ? "Active" : "Inactive"}
          </span>
        </div>

        <h3>{subject.name}</h3>

        <p>{subject.department}</p>

        <div className="subject-card-details">
          <span>{subject.program}</span>
          <span>Year {subject.study_year}</span>
          <span>Semester {subject.semester}</span>
        </div>

        <button
          className="event-action-button"
          onClick={() => handleSubjectEdit(subject)}
        >
          Edit Subject
        </button>
      </div>
    ))}
  </div>
)}
        
       </div>
        </>
       )}
      {/* USER MANAGEMENT */}
      {adminSection === "users" && (
      <div className="profile-details admin-content-card">
        <div className="admin-section-header">
          <button
            type="button"
            className="admin-back-button"
            onClick={() => setAdminSection("dashboard")}
          >
            ← Back to Dashboard
          </button>
          <h2>User Management</h2>
        </div>

        <p>
          View and manage student, faculty, and administrator accounts.
        </p>

        <div className="profile-actions">
  <button
    type="button"
    className="login-button"
    onClick={() => {
      setEditingUser(null);
      setUsersError("");
      setUsersMessage("");
      setShowNewUserForm(true);
    }}
  >
    + Add User
  </button>
</div>

        <div className="profile-actions">
          <div>
            <h3>{adminUsers.length}</h3>
            <p>Users Found</p>
          </div>

          <div>
            <h3>
              {adminUsers.filter((user) => user.role === "student").length}
            </h3>
            <p>Students</p>
          </div>

          <div>
            <h3>
              {adminUsers.filter((user) => user.role === "faculty").length}
            </h3>
            <p>Faculty</p>
          </div>

          <div>
            <h3>
              {adminUsers.filter((user) => user.role === "admin").length}
            </h3>
            <p>Administrators</p>
          </div>
        </div>

        {usersError && (
          <p className="error-message">{usersError}</p>
        )}

        {usersMessage && (
          <p className="event-success-message">{usersMessage}</p>
        )}

        <div className="subject-filters">
          <input
            type="text"
            placeholder="Search by name, username, email or department..."
            value={usersSearch}
            onChange={(e) => setUsersSearch(e.target.value)}
          />

          <select
            value={usersRoleFilter}
            onChange={(e) => setUsersRoleFilter(e.target.value)}
          >
            <option value="all">All Roles</option>
            <option value="student">Students</option>
            <option value="faculty">Faculty</option>
            <option value="admin">Administrators</option>
          </select>

          <select
            value={usersDepartmentFilter}
            onChange={(e) => setUsersDepartmentFilter(e.target.value)}
          >
            <option value="all">All Departments</option>
            {[...new Set(adminUsers.map((user) => user.department).filter(Boolean))]
              .sort()
              .map((department) => (
                <option key={department} value={department}>
                  {department}
                </option>
              ))}
          </select>
        </div>

              {editingUser && (
  <form
    className="profile-form subject-form"
    onSubmit={handleAdminUserSave}
  >
    <h2>Edit User Account</h2>

    <label>First Name</label>
    <input
      value={editingUser.first_name || ""}
      onChange={(e) =>
        setEditingUser({
          ...editingUser,
          first_name: e.target.value,
        })
      }
    />

    <label>Last Name</label>
    <input
      value={editingUser.last_name || ""}
      onChange={(e) =>
        setEditingUser({
          ...editingUser,
          last_name: e.target.value,
        })
      }
    />

    <label>Email</label>
    <input
      type="email"
      value={editingUser.email || ""}
      onChange={(e) =>
        setEditingUser({
          ...editingUser,
          email: e.target.value,
        })
      }
    />

    <label>Department</label>
    <input
      value={editingUser.department || ""}
      onChange={(e) =>
        setEditingUser({
          ...editingUser,
          department: e.target.value,
        })
      }
    />

    <label>User Role</label>
    <select
      value={editingUser.role}
      onChange={(e) =>
        setEditingUser({
          ...editingUser,
          role: e.target.value,
        })
      }
    >
      <option value="student">Student</option>
      <option value="faculty">Faculty</option>
      <option value="admin">Administrator</option>
    </select>

    {editingUser.role === "faculty" && (
  <>
    <label>Assigned Subjects</label>

    <div className="subject-assignment-list">
      {subjects
        .filter((subject) => subject.is_active)
        .map((subject) => (
          <label key={subject.id}>
            <input
              type="checkbox"
              checked={(editingUser.subjects || []).includes(subject.id)}
              onChange={(e) => {
                const currentSubjects = editingUser.subjects || [];

                setEditingUser({
                  ...editingUser,
                  subjects: e.target.checked
                    ? [...currentSubjects, subject.id]
                    : currentSubjects.filter(
                        (id) => id !== subject.id
                      ),
                });
              }}
            />
            {subject.name} ({subject.code})
          </label>
        ))}
    </div>
  </>
)}

  
    {editingUser.role === "student" && (
  <>
    <label>Program</label>
    <select
      value={editingUser.program || "BTECH"}
      onChange={(e) =>
        setEditingUser({
          ...editingUser,
          program: e.target.value,
        })
      }
    >
      <option value="BTECH">B.Tech</option>
      <option value="DIPLOMA">Diploma</option>
      <option value="MTECH">M.Tech</option>
      <option value="MBA">MBA</option>
      <option value="OTHER">Other</option>
    </select>

    <label>Study Year</label>
    <select
      value={editingUser.study_year || 1}
      onChange={(e) =>
        setEditingUser({
          ...editingUser,
          study_year: Number(e.target.value),
        })
      }
    >
      {[1, 2, 3, 4].map((year) => (
        <option key={year} value={year}>
          Year {year}
        </option>
      ))}
    </select>

    <label>Semester</label>
    <select
      value={editingUser.semester || 1}
      onChange={(e) =>
        setEditingUser({
          ...editingUser,
          semester: Number(e.target.value),
        })
      }
    >
      {[1, 2, 3, 4, 5, 6, 7, 8].map((semester) => (
        <option key={semester} value={semester}>
          Semester {semester}
        </option>
      ))}
    </select>

    <label>Admission Year</label>
    <input
      type="number"
      value={editingUser.admission_year || ""}
      onChange={(e) =>
        setEditingUser({
          ...editingUser,
          admission_year: e.target.value,
        })
      }
    />

    <label>Expected Graduation Year</label>
    <input
      type="number"
      value={editingUser.expected_graduation_year || ""}
      onChange={(e) =>
        setEditingUser({
          ...editingUser,
          expected_graduation_year: e.target.value,
        })
      }
    />
  </>
)}
    <label>
      <input
        type="checkbox"
        checked={editingUser.is_active}
        onChange={(e) =>
          setEditingUser({
            ...editingUser,
            is_active: e.target.checked,
          })
        }
      />
      Active Account
    </label>

    <div className="profile-actions">
      <button
        type="submit"
        className="login-button"
        disabled={userSaving}
      >
        {userSaving ? "Saving..." : "Save Changes"}
      </button>

      <button
        type="button"
        className="event-action-button"
        onClick={() => setEditingUser(null)}
        disabled={userSaving}
      >
        Cancel
      </button>
    </div>
  </form>
)}

        {showNewUserForm && (
  <form
    className="profile-form subject-form"
    onSubmit={handleAdminUserCreate}
  >
    <h2>Create New User</h2>

    <label>Username</label>
    <input
      value={newUserForm.username}
      onChange={(e) =>
        setNewUserForm({
          ...newUserForm,
          username: e.target.value,
        })
      }
      required
    />

    <label>Password</label>
    <input
      type="password"
      value={newUserForm.password}
      onChange={(e) =>
        setNewUserForm({
          ...newUserForm,
          password: e.target.value,
        })
      }
      minLength="8"
      required
    />

    <label>First Name</label>
    <input
      value={newUserForm.first_name}
      onChange={(e) =>
        setNewUserForm({
          ...newUserForm,
          first_name: e.target.value,
        })
      }
    />

    <label>Last Name</label>
    <input
      value={newUserForm.last_name}
      onChange={(e) =>
        setNewUserForm({
          ...newUserForm,
          last_name: e.target.value,
        })
      }
    />

    <label>Email</label>
    <input
      type="email"
      value={newUserForm.email}
      onChange={(e) =>
        setNewUserForm({
          ...newUserForm,
          email: e.target.value,
        })
      }
    />

    <label>Department</label>
    <input
      value={newUserForm.department}
      onChange={(e) =>
        setNewUserForm({
          ...newUserForm,
          department: e.target.value,
        })
      }
    />

    <label>User Role</label>
    <select
      value={newUserForm.role}
      onChange={(e) =>
        setNewUserForm({
          ...newUserForm,
          role: e.target.value,
        })
      }
    >
      <option value="student">Student</option>
      <option value="faculty">Faculty</option>
      <option value="admin">Administrator</option>
    </select>

    {newUserForm.role === "faculty" && (
  <>
    <label>Assigned Subjects</label>
    <div className="subject-assignment-list">
      {subjects.filter((subject) => subject.is_active).length === 0 ? (
        <p>No active subjects available.</p>
      ) : (
        subjects
          .filter((subject) => subject.is_active)
          .map((subject) => (
            <label key={subject.id}>
              <input
                type="checkbox"
                checked={(newUserForm.subjects || []).includes(subject.id)}
                onChange={(e) => {
                  const currentSubjects = newUserForm.subjects || [];
                  setNewUserForm({
                    ...newUserForm,
                    subjects: e.target.checked
                      ? [...currentSubjects, subject.id]
                      : currentSubjects.filter((id) => id !== subject.id),
                  });
                }}
              />
              {subject.name} ({subject.code})
            </label>
          ))
      )}
    </div>
  </>
)}

    <div className="profile-actions">
      <button
        type="submit"
        className="login-button"
        disabled={userSaving}
      >
        {userSaving ? "Creating..." : "Create Account"}
      </button>

      <button
        type="button"
        className="event-action-button"
        onClick={() => setShowNewUserForm(false)}
        disabled={userSaving}
      >
        Cancel
      </button>
    </div>
  </form>
)}

        <div className="subject-catalogue-heading">
          <h2>Registered Users</h2>
          <p>{adminUsers.length} user(s) found</p>
        </div>

        {usersLoading ? (
          <p>Loading users...</p>
        ) : adminUsers.length === 0 ? (
          <p>No users found.</p>
        ) : (
          <div className="subject-grid">
            {adminUsers.map((user) => (
              <div key={user.id} className="subject-card">
                <div className="subject-card-header">
                  <span className="subject-code">
                    {user.username}
                  </span>

                  <span
                    className={`subject-status ${
                      user.is_active ? "active" : "inactive"
                    }`}
                  >
                    {user.is_active ? "Active" : "Inactive"}
                  </span>
                </div>

                <h3>
                  {user.first_name} {user.last_name}
                </h3>

                <p>{user.email || "No email provided"}</p>

                <div className="subject-card-details">
                  <span>{user.role}</span>
                  <span>{user.department || "No department"}</span>
                </div>

                <button
  className="event-action-button"
  onClick={() => {
    setEditingUser({ ...user });
    setUsersError("");
    setUsersMessage("");
  }}
>
  Edit User
</button>
              </div>
            ))}
          </div>
        )}
      </div>
      )}
    </section>
  );
}

  function renderActivePage() {
  if (activePage === "AI Campus Assistant") {
  return <AIChat token={token} />;}
  if (activePage === "Dashboard") return renderDashboard();
  if (activePage === "Announcements") return renderAnnouncements();
  if (activePage === "Events & Competitions") return renderEvents();
  if (activePage === "Examinations") return renderExaminations();
  if (activePage === "Notes & Resources") {
  if (selectedResource) return renderResourceViewer();

  return showResourceCategories
    ? renderResourceCategories()
    : renderResources();
}
if (activePage === "Student Associations") {
  return renderStudentAssociations();
}

if (activePage === "My Profile") return renderMyProfile();
if (activePage === "Admin Panel" && profile?.role === "admin") {
  return renderAdminPanel();
}
  return renderPlaceholder();
}

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">C</div>
          <div>
            <h2>CampusIQ</h2>
            <p>Intelligence Platform</p>
          </div>
        </div>

        <p className="menu-label">WORKSPACE</p>

        <nav className="navigation">
          {menuItems .filter((item) => item !== "Admin Panel" || profile?.role === "admin") .map((item) => (
            <button
              key={item}
              className={`nav-item ${activePage === item ? "active" : ""}`}
              onClick={() => setActivePage(item)}
            >
              {item}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="avatar">{displayName.charAt(0).toUpperCase()}</div>
          <div className="user-summary">
            <strong>{displayName}</strong>
            <span>{profile.role}</span>
          </div>
          <button className="logout-button" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <span>Workspace / {activePage}</span>
          <span>{profile.program || "Campus Portal"}</span>
        </header>

        <section className="page-content">{renderActivePage()}</section>
      </main>
    </div>
  );
}

export default App;
