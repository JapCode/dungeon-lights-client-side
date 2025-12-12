-- ============================================
-- TABLE: scene
-- (opcional, si aún no la tienes)
-- ============================================

CREATE TABLE IF NOT EXISTS scene (
    id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
    name TEXT NOT NULL,
    music_url TEXT,
    pattern JSONB,
    duration INTEGER,
    "createdAt" TIMESTAMP NOT NULL DEFAULT NOW(),
    "updatedAt" TIMESTAMP NOT NULL DEFAULT NOW()
);

-- ============================================
-- TABLE: room
-- ============================================

CREATE TABLE IF NOT EXISTS room (
    id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
    name TEXT NOT NULL,
    description TEXT,
    "sceneId" TEXT,
    "createdAt" TIMESTAMP NOT NULL DEFAULT NOW(),
    "updatedAt" TIMESTAMP NOT NULL DEFAULT NOW(),
    CONSTRAINT fk_room_scene FOREIGN KEY ("sceneId") REFERENCES scene(id) ON DELETE SET NULL
);

-- ============================================
-- TABLE: room_member
-- (Miembros normales de la sala)
-- ============================================

CREATE TABLE IF NOT EXISTS room_member (
    id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
    "roomId" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT 'member',
    "createdAt" TIMESTAMP NOT NULL DEFAULT NOW(),
    CONSTRAINT fk_member_room FOREIGN KEY ("roomId") REFERENCES room(id) ON DELETE CASCADE,
    CONSTRAINT fk_member_user FOREIGN KEY ("userId") REFERENCES "user"(id) ON DELETE CASCADE,
    CONSTRAINT unique_room_user UNIQUE ("roomId", "userId")
);

CREATE TABLE IF NOT EXISTS led_module (
    id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
    "roomId" TEXT NOT NULL,
    name TEXT NOT NULL,
    "apiKey" TEXT UNIQUE NOT NULL,
    "createdAt" TIMESTAMP NOT NULL DEFAULT NOW(),
    "updatedAt" TIMESTAMP NOT NULL DEFAULT NOW(),
    CONSTRAINT fk_led_room FOREIGN KEY ("roomId") REFERENCES room(id) ON DELETE CASCADE
);

-- ============================================
-- INDEXES
-- ============================================

CREATE INDEX IF NOT EXISTS idx_room_member_roomId ON room_member("roomId");
CREATE INDEX IF NOT EXISTS idx_room_member_userId ON room_member("userId");

CREATE INDEX IF NOT EXISTS idx_led_roomId ON led_module("roomId");

CREATE INDEX IF NOT EXISTS idx_room_sceneId ON room("sceneId");
