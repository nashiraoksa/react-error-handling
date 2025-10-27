import { useState } from "react";
import "./App.css";
import { buatTodo } from "./todos";
import { z } from "zod";

const registerSchema = z
  .object({
    username: z.string().min(1, "Username wajib diisi"),
    email: z.string().email("Email tidak valid"),
    password: z.string().min(6, "Password minimal 6 karakter"),
    confirmPassword: z.string().min(1, "Konfirmasi password wajib diisi"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Konfirmasi password tidak cocok",
    path: ["confirmPassword"],
  });

type RegisterFormData = z.infer<typeof registerSchema>;

function App() {
  const [judul, setJudul] = useState("");

  async function tambah() {
    await buatTodo(judul);
  }

  async function testError() {
    await buatTodo("error");
  }

  const [form, setForm] = useState<RegisterFormData>({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState<string | null>(null);
  const [sukses, setSukses] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submitForm = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSukses(null);

    const validasi = registerSchema.safeParse(form);

    if (!validasi.success) {
      setError(validasi.error.issues[0]?.message || "validasi gagal");
      return;
    }

    setSukses("data valid");
  };

  return (
    <>
      <input type="text" value={judul} onChange={(e) => setJudul(e.target.value)} />
      <button onClick={tambah}>Tambah</button>
      <button onClick={testError}>Test Error</button>

      <div>
        <h2>Form Registrasi - React Validation</h2>
        <form onSubmit={submitForm}>
          <input
            name="username"
            placeholder="Username"
            type="text"
            value={form.username}
            onChange={handleChange}
          />
          <input
            name="email"
            placeholder="Email"
            type="email"
            value={form.email}
            onChange={handleChange}
          />
          <input
            name="password"
            placeholder="Password"
            type="password"
            value={form.password}
            onChange={handleChange}
          />
          <input
            name="confirmPassword"
            placeholder="confirm Password"
            type="password"
            value={form.confirmPassword}
            onChange={handleChange}
          />
          <button type="submit">Submit</button>
        </form>
        {error && <p style={{ color: "red" }}>{error}</p>}
        {sukses && <p style={{ color: "green" }}>{sukses}</p>}
      </div>
    </>
  );
}

export default App;
