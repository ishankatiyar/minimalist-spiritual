/**
 * The letter being written. It lives in memory and in this browser's
 * localStorage, and nowhere else.
 */
export interface Letter {
  title: string;
  body: string;
  name: string;
}

interface DraftState {
  letter: Letter;
  status: "idle" | "saving" | "saved" | "failed";
}

const STORAGE_KEY = "dear-kanha:draft";
const SAVE_DELAY_MS = 500;

const emptyState: DraftState = { letter: { title: "", body: "", name: "" }, status: "idle" };

let state = emptyState;
let loaded = false;
let saveTimer: ReturnType<typeof setTimeout> | undefined;
const listeners = new Set<() => void>();

export const isBlank = ({ title, body, name }: Letter) => !(title + body + name).trim();

function setState(next: DraftState) {
  state = next;
  listeners.forEach((listener) => listener());
}

function read(): DraftState {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null");
    if (!saved || typeof saved !== "object") return emptyState;
    const text = (value: unknown) => (typeof value === "string" ? value : "");
    const letter = { title: text(saved.title), body: text(saved.body), name: text(saved.name) };
    return { letter, status: isBlank(letter) ? "idle" : "saved" };
  } catch {
    return emptyState;
  }
}

/** Writes any pending change immediately. */
function flush() {
  if (saveTimer === undefined) return;
  clearTimeout(saveTimer);
  saveTimer = undefined;
  try {
    if (isBlank(state.letter)) {
      localStorage.removeItem(STORAGE_KEY);
      setState({ ...state, status: "idle" });
    } else {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.letter));
      setState({ ...state, status: "saved" });
    }
  } catch {
    setState({ ...state, status: "failed" });
  }
}

function onStorage(event: StorageEvent) {
  // Follow edits from another tab, unless this one has unsaved words.
  if ((event.key === STORAGE_KEY || event.key === null) && saveTimer === undefined) {
    setState(read());
  }
}

function onVisibilityChange() {
  if (document.visibilityState === "hidden") flush();
}

export const draftStore = {
  subscribe(listener: () => void) {
    if (listeners.size === 0) {
      window.addEventListener("storage", onStorage);
      window.addEventListener("pagehide", flush);
      document.addEventListener("visibilitychange", onVisibilityChange);
    }
    listeners.add(listener);

    return () => {
      listeners.delete(listener);
      if (listeners.size > 0) return;
      flush();
      // Another tab may change the draft while nobody is listening here.
      loaded = false;
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("pagehide", flush);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  },

  getSnapshot() {
    if (!loaded) {
      loaded = true;
      // If storage is unavailable, keep whatever is already in memory.
      if (state.status !== "failed") state = read();
    }
    return state;
  },

  getServerSnapshot: () => emptyState,

  update(change: Partial<Letter>) {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(flush, SAVE_DELAY_MS);
    setState({
      letter: { ...state.letter, ...change },
      status: state.status === "failed" ? "failed" : "saving",
    });
  },

  clear() {
    clearTimeout(saveTimer);
    saveTimer = undefined;
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Storage is unavailable, so nothing was kept there.
    }
    setState(emptyState);
  },
};
