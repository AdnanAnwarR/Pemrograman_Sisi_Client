import axios from "@/Utils/AxiosInstance";

// Login: cari user berdasarkan email, lalu cocokkan password
export const login = async (email, password) => {
  const response = await axios.get("/users", {
    params: { email },
  });

  const user = response.data.find(
    (item) => item.email === email && item.password === password,
  );

  if (!user) {
    throw new Error("Email atau password salah!");
  }

  return user;
};
