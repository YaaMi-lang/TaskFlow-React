
import { useState, useEffect } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import TodoStats from "./components/TodoStats";
import "./App.css";

export default function App() {

  const [todos, setTodos] = useState(() => {
    try {
      const saved = localStorage.getItem("todos");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [halaman, setHalaman] = useState("beranda");

  // Menyimpan data ke Local Storage saat todos berubah
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const tambah = (teks) => {
    setTodos([
      ...todos,
      { id: Date.now(), teks, selesai: false }
    ]);
  };

  const hapus = (id) => {
    setTodos(todos.filter((t) => t.id !== id));
  };

  const toggle = (id) => {
    setTodos(
      todos.map((t) =>
        t.id === id ? { ...t, selesai: !t.selesai } : t
      )
    );
  };

  const total = todos.length;
  const belum = todos.filter((t) => !t.selesai).length;
  const selesai = todos.filter((t) => t.selesai).length;

  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">✓</div>
          <div>
            <h2>TaskFlow</h2>
            <p>Plan. Track. Achieve.</p>
          </div>
        </div>

        <nav className="navigation">
          <button
            className={halaman === "beranda" ? "nav-link active" : "nav-link"}
            onClick={() => setHalaman("beranda")}
          >
            <span>⌂</span> Beranda
          </button>

          <button
            className={halaman === "tugas" ? "nav-link active" : "nav-link"}
            onClick={() => setHalaman("tugas")}
          >
            <span>☷</span> Semua Tugas
          </button>
        </nav>

        <div className="sidebar-quote">
          <span>✦</span>
          <p>"Selesaikan tugasmu langkah demi langkah."</p>
          <div className="quote-line"></div>
        </div>

        <div className="sidebar-bottom">
          <span>⚙ Pengaturan</span>
          <span>ⓘ Tentang</span>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <span>
            Ruang Kerja / {halaman === "beranda" ? "Beranda" : "Semua Tugas"}
          </span>

          <div className="profile">
            <div className="avatar">M</div>
            <span>Mahasiswa</span>
          </div>
        </header>

        {halaman === "beranda" ? (
          <section className="page-content">
            <div className="eyebrow">WORKSPACE / PERSONAL</div>
            <h1>Halo, Mahasiswa.</h1>
            <p className="page-description">
              Selamat datang kembali! Mari kembangkan tugasmu.
            </p>

            <div className="section-heading">
              <div className="eyebrow">YOUR PROGRESS</div>
              <h2>Ringkasan Aktivitas</h2>
            </div>

            <div className="summary-grid">
              <div className="summary-card purple">
                <div className="summary-icon">☷</div>
                <div>
                  <span>Total Tugas</span>
                  <strong>{total}</strong>
                </div>
              </div>

              <div className="summary-card cream">
                <div className="summary-icon">◷</div>
                <div>
                  <span>Belum Selesai</span>
                  <strong>{belum}</strong>
                </div>
              </div>

              <div className="summary-card cream">
                <div className="summary-icon">✓</div>
                <div>
                  <span>Tugas Selesai</span>
                  <strong>{selesai}</strong>
                </div>
              </div>
            </div>

            <div className="welcome-card">
              <div>
                <div className="eyebrow">KEEP GOING</div>
                <h2>Siap menyelesaikan tugas berikutnya?</h2>
                <p>Lihat seluruh daftar tugas dan lanjutkan pekerjaanmu.</p>
              </div>

              <button
                className="primary-button"
                onClick={() => setHalaman("tugas")}
              >
                Lihat Semua Tugas →
              </button>
            </div>
          </section>
        ) : (
          <section className="page-content">
            <div className="eyebrow">WORKSPACE / TASK MANAGEMENT</div>
            <h1>Semua Tugas.</h1>
            <p className="page-description">
              Catat, kelola, dan selesaikan tugas kuliahmu di sini.
            </p>

            <div className="task-form-wrapper">
              <TodoForm onTambah={tambah} />
            </div>

            <div className="task-panel">
              <div className="task-panel-heading">
                <div>
                  <div className="eyebrow">YOUR ACTIVITIES</div>
                  <h2>Daftar Tugas</h2>
                </div>
                <span className="task-label">MY TASKS</span>
              </div>

              <TodoStats todos={todos} />

              <TodoList
                todos={todos}
                onHapus={hapus}
                onToggle={toggle}
              />
            </div>
          </section>
        )}

        <footer className="footer">
          <strong>TaskFlow</strong>
          <span>Produktivitas dimulai dari hal kecil.</span>
        </footer>
      </main>
    </div>
  );
}
