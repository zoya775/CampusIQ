const API_BASE_URL = "http://127.0.0.1:8000/api";

function getErrorMessage(data, fallback) {
  if (typeof data?.detail === "string") {
    return data.detail;
  }

  if (data && typeof data === "object") {
    return Object.entries(data)
      .map(([field, messages]) => {
        const message = Array.isArray(messages)
          ? messages.join(", ")
          : String(messages);

        return `${field}: ${message}`;
      })
      .join(" | ") || fallback;
  }

  return fallback;
}

export async function login(username, password) {
  const response = await fetch(`${API_BASE_URL}/accounts/login/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ username, password }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.detail || "Login failed.");
  }

  return data;
}

export async function getMyProfile(token) {
  const response = await fetch(`${API_BASE_URL}/accounts/me/`, {
    headers: {
      Authorization: `Token ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.detail || "Could not load your profile.");
  }

  return data;
}

export async function getAnnouncements(token) {
  const response = await fetch(
    `${API_BASE_URL}/campus/announcements/`,
    {
      headers: {
        Authorization: `Token ${token}`,
      },
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.detail || "Could not load announcements."
    );
  }

  return data;
}

export async function createAnnouncement(token, announcementData) {
  const response = await fetch(
    `${API_BASE_URL}/campus/announcements/create/`,
    {
      method: "POST",
      headers: {
        Authorization: `Token ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(announcementData),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.detail || "Could not create announcement."
    );
  }

  return data;
}

export async function getEvents(token, view = "upcoming") {
  const response = await fetch(
    `${API_BASE_URL}/campus/events/?view=${view}`,
    {
      headers: {
        Authorization: `Token ${token}`,
      },
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.detail || "Could not load events.");
  }

  return data.results ?? data;
}

export async function registerForEvent(token, eventId) {
  const response = await fetch(
    `${API_BASE_URL}/campus/events/${eventId}/register/`,
    {
      method: "POST",
      headers: {
        Authorization: `Token ${token}`,
      },
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.detail || "Could not register for event.");
  }

  return data;
}

export async function getMyRegistrations(token) {
  const response = await fetch(
    `${API_BASE_URL}/campus/registrations/mine/`,
    {
      headers: {
        Authorization: `Token ${token}`,
      },
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.detail || "Could not load registrations.");
  }

  return data.results ?? data;
}

export async function cancelRegistration(token, registrationId) {
  const response = await fetch(
    `${API_BASE_URL}/campus/registrations/${registrationId}/cancel/`,
    {
      method: "POST",
      headers: {
        Authorization: `Token ${token}`,
      },
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.detail || "Could not cancel registration.");
  }

  return data;
}


export async function getExaminations(token, view = "upcoming") {
  const response = await fetch(
    `${API_BASE_URL}/campus/examinations/?view=${view}`,
    { headers: { Authorization: `Token ${token}` } }
  );
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.detail || "Could not load examination schedule.");
  }
  return data.results ?? data;
}


export async function getResources(
  token,
  search = "",
  category = "",
  subject = ""
) {
  const params = new URLSearchParams();

  if (search) params.append("search", search);
  if (category) params.append("category", category);
  if (subject) params.append("subject", subject);

  const response = await fetch(
    `${API_BASE_URL}/campus/resources/?${params.toString()}`,
    {
      headers: {
        Authorization: `Token ${token}`,
      },
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.detail || "Could not load resources."
    );
  }

  return data.results ?? data;
}

export async function uploadResource(token, formData) {
  const response = await fetch(
    `${API_BASE_URL}/campus/resources/create/`,
    {
      method: "POST",
      headers: {
        Authorization: `Token ${token}`,
      },
      body: formData,
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.detail || "Could not upload resource."
    );
  }

  return data;
}

export async function updateResource(token, resourceId, formData) {
  const response = await fetch(
    `${API_BASE_URL}/campus/resources/${resourceId}/`,
    {
      method: "PATCH",
      headers: {
        Authorization: `Token ${token}`,
      },
      body: formData,
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      getErrorMessage(data, "Could not update resource.")
    );
  }

  return data;
}
export async function deleteResource(token, resourceId) {
  const response = await fetch(
    `${API_BASE_URL}/campus/resources/${resourceId}/`,
    {
      method: "DELETE",
      headers: {
        Authorization: `Token ${token}`,
      },
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.detail || "Could not delete resource.");
  }

  return data;
}

export async function getAssociations(token) {
  const response = await fetch(
    `${API_BASE_URL}/campus/associations/`,
    {
      headers: {
        Authorization: `Token ${token}`,
      },
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.detail || "Could not load associations.");
  }

  return data.results ?? data;
}


export async function getAssociationCommittee(token, associationId) {
  const response = await fetch(
    `${API_BASE_URL}/campus/associations/${associationId}/committee/`,
    {
      headers: {
        Authorization: `Token ${token}`,
      },
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.detail || "Could not load committee members.");
  }

  return data.results ?? data;
}


export async function getAssociationAnnouncements(token, associationId) {
  const response = await fetch(
    `${API_BASE_URL}/campus/associations/${associationId}/announcements/`,
    {
      headers: {
        Authorization: `Token ${token}`,
      },
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.detail || "Could not load association announcements.");
  }

  return data.results ?? data;
}
export async function createAssociationAnnouncement(
  token,
  associationId,
  announcementData
) {
  const response = await fetch(
    `${API_BASE_URL}/campus/associations/${associationId}/announcements/create/`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Token ${token}`,
      },
      body: JSON.stringify(announcementData),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.detail || "Could not publish association announcement."
    );
  }

  return data;
}

export async function getAssociationFeeNotices(token, associationId) {
  const response = await fetch(
    `${API_BASE_URL}/campus/associations/${associationId}/fee-notices/`,
    {
      headers: {
        Authorization: `Token ${token}`,
      },
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.detail || "Could not load fee notices.");
  }

  return data.results ?? data;
}


export async function updateMyProfile(token, profileData) {
  const response = await fetch(
    `${API_BASE_URL}/accounts/me/`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Token ${token}`,
      },
      body: JSON.stringify(profileData),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    const errorMessage =
      typeof data === "object"
        ? Object.values(data).flat().join(" ")
        : "Could not update your profile.";

    throw new Error(errorMessage);
  }

  return data;
}
export async function getSubjects(token) {
  const response = await fetch(
    `${API_BASE_URL}/campus/subjects/`,
    {
      headers: {
        Authorization: `Token ${token}`,
      },
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      getErrorMessage(data, "Could not load subjects.")
    );
  }

  return data.results ?? data;
}


export async function createSubject(token, subjectData) {
  const response = await fetch(
    `${API_BASE_URL}/campus/subjects/`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Token ${token}`,
      },
      body: JSON.stringify(subjectData),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      getErrorMessage(data, "Could not create subject.")
    );
  }

  return data;
}


export async function updateSubject(token, subjectId, subjectData) {
  const response = await fetch(
    `${API_BASE_URL}/campus/subjects/${subjectId}/`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Token ${token}`,
      },
      body: JSON.stringify(subjectData),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      getErrorMessage(data, "Could not update subject.")
    );
  }

  return data;
}

// ADMIN PANEL - USER MANAGEMENT

export async function getAdminUsers(
  token,
  search = "",
  role = "",
  department = ""
) {
  const params = new URLSearchParams();

  if (search) params.append("search", search);
  if (role && role !== "all") params.append("role", role);
  if (department && department !== "all") {
    params.append("department", department);
  }

  const response = await fetch(
    `${API_BASE_URL}/accounts/users/?${params.toString()}`,
    {
      headers: {
        Authorization: `Token ${token}`,
      },
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      getErrorMessage(data, "Could not load users.")
    );
  }

  return data.results ?? data;
}


export async function updateAdminUser(token, userId, userData) {
  const response = await fetch(
    `${API_BASE_URL}/accounts/users/${userId}/`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Token ${token}`,
      },
      body: JSON.stringify(userData),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      getErrorMessage(data, "Could not update user.")
    );
  }

  return data;
}

// Create a new user account
export async function createAdminUser(token, userData) {
  const response = await fetch(
    `${API_BASE_URL}/accounts/users/`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Token ${token}`,
      },
      body: JSON.stringify(userData),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      getErrorMessage(data, "Could not create user.")
    );
  }

  return data;
}


// ==========================================
// ASSIGNMENT SUBMISSIONS
// ==========================================

// Student: Submit an assignment
export async function submitAssignment(token, assignmentId, formData) {
  const response = await fetch(
    `${API_BASE_URL}/campus/assignments/${assignmentId}/submit/`,
    {
      method: "POST",
      headers: {
        Authorization: `Token ${token}`,
      },
      body: formData,
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      getErrorMessage(data, "Could not submit assignment.")
    );
  }

  return data;
}


// Student: Get all my assignment submissions
export async function getMyAssignmentSubmissions(token) {
  const response = await fetch(
    `${API_BASE_URL}/campus/assignments/my-submissions/`,
    {
      headers: {
        Authorization: `Token ${token}`,
      },
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      getErrorMessage(data, "Could not load your submissions.")
    );
  }

  return data.results ?? data;
}


// Student: Get submission for a particular assignment
export async function getMyAssignmentSubmission(token, assignmentId) {
  const response = await fetch(
    `${API_BASE_URL}/campus/assignments/${assignmentId}/my-submission/`,
    {
      headers: {
        Authorization: `Token ${token}`,
      },
    }
  );

  if (response.status === 404) {
    return null;
  }

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      getErrorMessage(data, "Could not load assignment submission.")
    );
  }

  return data;
}


// Faculty: View submissions for a particular assignment
export async function getAssignmentSubmissions(token, assignmentId) {
  const response = await fetch(
    `${API_BASE_URL}/campus/assignments/${assignmentId}/submissions/`,
    {
      headers: {
        Authorization: `Token ${token}`,
      },
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      getErrorMessage(data, "Could not load student submissions.")
    );
  }

  return data.results ?? data;
}


export async function sendAIMessage(token, message, history = []) {
  const response = await fetch(
    `${API_BASE_URL}/campus/ai/chat/`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Token ${token}`,
      },
      body: JSON.stringify({
        message,
        history,
      }),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      getErrorMessage(data, "The AI assistant could not respond.")
    );
  }

  return {
  reply: data.reply,
  sources: data.sources || [],
};
}

export async function summarizeResource(token, resourceId) {
  const response = await fetch(
    `${API_BASE_URL}/campus/resources/${resourceId}/summarize/`,
    {
      method: "POST",
      headers: {
        Authorization: `Token ${token}`,
      },
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.detail || "Unable to summarize this resource."
    );
  }

  return data;
}


export async function generateResourceQuiz(
  token,
  resourceId,
  numQuestions = 5,
  difficulty = "medium"
) {
  const response = await fetch(
    `${API_BASE_URL}/campus/resources/${resourceId}/quiz/`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Token ${token}`,
      },
      body: JSON.stringify({
        num_questions: numQuestions,
        difficulty: difficulty,
      }),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.detail || "Unable to generate a quiz for this resource."
    );
  }

  return data;
}
