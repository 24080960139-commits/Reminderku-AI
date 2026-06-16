-- ============================================================
-- SUPABASE SCHEMA — ReminderKu AI
-- Jalankan di: Supabase Dashboard > SQL Editor > New Query
-- ============================================================

-- Tabel users
CREATE TABLE IF NOT EXISTS public.users (
    id          UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
    nama        VARCHAR(255) NOT NULL,
    email       VARCHAR(255) NOT NULL UNIQUE,
    password    VARCHAR(255) NOT NULL,
    created_at  TIMESTAMPTZ DEFAULT NOW(),
    updated_at  TIMESTAMPTZ DEFAULT NOW()
);

-- Tabel tasks
CREATE TABLE IF NOT EXISTS public.tasks (
    id           UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id      UUID        NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    nama_tugas   VARCHAR(255) NOT NULL,
    mata_kuliah  VARCHAR(255) NOT NULL,
    deskripsi    TEXT        DEFAULT '',
    deadline     DATE        NOT NULL,
    kesulitan    VARCHAR(50) NOT NULL,  -- Mudah, Sedang, Sulit
    status       VARCHAR(50) DEFAULT 'Belum Selesai',
    created_at   TIMESTAMPTZ DEFAULT NOW(),
    updated_at   TIMESTAMPTZ DEFAULT NOW()
);

-- Tabel ai_recommendations
CREATE TABLE IF NOT EXISTS public.ai_recommendations (
    id         UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
    task_id    UUID        NOT NULL REFERENCES public.tasks(id) ON DELETE CASCADE,
    hasil_ai   TEXT        NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- INDEX untuk performa query
-- ============================================================
CREATE INDEX IF NOT EXISTS idx_tasks_user_id    ON public.tasks(user_id);
CREATE INDEX IF NOT EXISTS idx_tasks_deadline   ON public.tasks(deadline);
CREATE INDEX IF NOT EXISTS idx_ai_rec_task_id   ON public.ai_recommendations(task_id);

-- ============================================================
-- ROW LEVEL SECURITY
-- Backend pakai service_role key → bypass RLS otomatis
-- RLS di sini hanya untuk proteksi akses langsung (opsional)
-- ============================================================
ALTER TABLE public.users              ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tasks              ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ai_recommendations ENABLE ROW LEVEL SECURITY;

-- Policy: service_role bisa akses semua (backend)
CREATE POLICY "Service role full access users"
    ON public.users FOR ALL TO service_role USING (true) WITH CHECK (true);

CREATE POLICY "Service role full access tasks"
    ON public.tasks FOR ALL TO service_role USING (true) WITH CHECK (true);

CREATE POLICY "Service role full access ai_rec"
    ON public.ai_recommendations FOR ALL TO service_role USING (true) WITH CHECK (true);

-- ============================================================
-- TRIGGER: auto-update updated_at
-- ============================================================
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS users_updated_at ON public.users;
CREATE TRIGGER users_updated_at
    BEFORE UPDATE ON public.users
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS tasks_updated_at ON public.tasks;
CREATE TRIGGER tasks_updated_at
    BEFORE UPDATE ON public.tasks
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
