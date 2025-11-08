export const getSessionId = (): string => {
  let id = localStorage.getItem("session_id");

  if (!id) {
    if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
      id = crypto.randomUUID();
    } else {
      id = `${Date.now()}-${Math.random().toString(36).substring(2, 10)}`;
    }

    localStorage.setItem("session_id", id);
  }

  return id;
};
