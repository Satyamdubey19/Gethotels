export const SignUp = async (data) => {
  try {
    const response = await fetch("/api/auth/admin/signup", {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(data),
    });
    return await response.json();
  } catch (error) {
    return Promise.reject({
      error: true,
      message: "Error signup Admin",
      details: error,
    });
  }
};
