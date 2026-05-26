// src/services/api.js

const BASE_URL = "http://localhost:5000/api";


function request(path, options = {}) {
  const userId = localStorage.getItem("user_id");

  const res = fetch(`${BASE_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(userId ? { "user_id": userId } : {}),
    },
    ...options,
  });

  return res.then(async (r) => {
    if (!r.ok) {
      const error = await r.json().catch(() => ({ message: r.statusText }));
      throw new Error(error.message || "Request failed");
    }
    return r.json();
  });
}


export function loginUser(email, password) {
  return request("/signin", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
}


export function fetchTasks() {
  return request("/tasks");
}


export function addTask(name) {
  return request("/tasks", {
    method: "POST",
    body: JSON.stringify({ name }),
  });
}

export function addSubtask(taskId, name) {
  return request("/subtasks", {
    method: "POST",
    body: JSON.stringify({ task_id: taskId, name }),
  });
}


export function markTaskDone(taskId, durationSeconds) {
  return request(`/tasks/${taskId}/done`, {
    method: "PATCH",
    body: JSON.stringify({ durationSeconds }),
  });
}


export function fetchSubtasks(taskId) {
  return request(`/subtasks?task_id=${taskId}`);
}




export function saveTimeEntry({ taskId, subTaskId, durationSeconds, startedAt, stoppedAt }) {
  return request("/time-entries", {
    method: "POST",
    body: JSON.stringify({ taskId, subTaskId, durationSeconds, startedAt, stoppedAt }),
  });
}


export function fetchTimeEntries({ taskId, subTaskId }) {
  const params = new URLSearchParams({ taskId });
  if (subTaskId) params.append("subTaskId", subTaskId);
  return request(`/time-entries?${params.toString()}`);
}