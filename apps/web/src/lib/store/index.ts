import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { subscribeWithSelector } from 'zustand/middleware';

export type FurnitureItem = {
  id: string;
  catalogId: string;
  name: string;
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
  color: string;
  category: string;
  zIndex: number;
  locked: boolean;
  visible: boolean;
};

export type RoomConfig = {
  width: number;
  height: number;
  wallColor: string;
  floorColor: string;
  floorTexture: string;
  wallTexture: string;
  ambientLight: number;
  lightColor: string;
};

export type HistoryEntry = {
  items: FurnitureItem[];
  roomConfig: RoomConfig;
};

type SelectionState = {
  selectedIds: string[];
  isMultiSelect: boolean;
};

type EditorState = {
  // Room data
  roomId: string | null;
  roomName: string;
  items: FurnitureItem[];
  roomConfig: RoomConfig;

  // Editor UI state
  tool: 'select' | 'pan' | 'measure';
  zoom: number;
  panX: number;
  panY: number;
  showGrid: boolean;
  snapToGrid: boolean;
  gridSize: number;
  viewMode: '2d' | '3d';

  // Selection
  selection: SelectionState;

  // History
  history: HistoryEntry[];
  historyIndex: number;

  // UI panels
  showFurnitureSidebar: boolean;
  showPropertiesPanel: boolean;
  showLayersPanel: boolean;
  showAIPanel: boolean;
  isSaving: boolean;
  isModified: boolean;
};

type EditorActions = {
  // Item management
  addItem: (item: FurnitureItem) => void;
  updateItem: (id: string, updates: Partial<FurnitureItem>) => void;
  removeItem: (id: string) => void;
  duplicateItem: (id: string) => void;
  moveItemLayer: (id: string, direction: 'up' | 'down' | 'top' | 'bottom') => void;

  // Selection
  selectItem: (id: string, multi?: boolean) => void;
  selectAll: () => void;
  clearSelection: () => void;
  removeSelected: () => void;

  // Room config
  updateRoomConfig: (updates: Partial<RoomConfig>) => void;
  setRoomId: (id: string) => void;
  setRoomName: (name: string) => void;

  // Editor controls
  setTool: (tool: EditorState['tool']) => void;
  setZoom: (zoom: number) => void;
  setPan: (x: number, y: number) => void;
  resetView: () => void;
  toggleGrid: () => void;
  toggleSnap: () => void;
  setViewMode: (mode: '2d' | '3d') => void;

  // History
  undo: () => void;
  redo: () => void;
  pushHistory: () => void;

  // UI
  toggleFurnitureSidebar: () => void;
  togglePropertiesPanel: () => void;
  toggleLayersPanel: () => void;
  toggleAIPanel: () => void;
  setSaving: (saving: boolean) => void;
  setModified: (modified: boolean) => void;

  // Import
  loadRoom: (items: FurnitureItem[], config: RoomConfig, id: string, name: string) => void;
};

const defaultRoomConfig: RoomConfig = {
  width: 500,
  height: 400,
  wallColor: '#f5f0e8',
  floorColor: '#d4c4a0',
  floorTexture: 'wood',
  wallTexture: 'plain',
  ambientLight: 0.8,
  lightColor: '#ffffff',
};

export const useEditorStore = create<EditorState & EditorActions>()(
  subscribeWithSelector(
    immer((set, get) => ({
      // Initial state
      roomId: null,
      roomName: 'Untitled Room',
      items: [],
      roomConfig: defaultRoomConfig,
      tool: 'select',
      zoom: 1,
      panX: 0,
      panY: 0,
      showGrid: true,
      snapToGrid: true,
      gridSize: 20,
      viewMode: '2d',
      selection: { selectedIds: [], isMultiSelect: false },
      history: [],
      historyIndex: -1,
      showFurnitureSidebar: true,
      showPropertiesPanel: true,
      showLayersPanel: false,
      showAIPanel: false,
      isSaving: false,
      isModified: false,

      // Actions
      addItem: (item) =>
        set((state) => {
          state.items.push(item);
          state.isModified = true;
        }),

      updateItem: (id, updates) =>
        set((state) => {
          const idx = state.items.findIndex((i) => i.id === id);
          if (idx !== -1) {
            Object.assign(state.items[idx], updates);
            state.isModified = true;
          }
        }),

      removeItem: (id) =>
        set((state) => {
          state.items = state.items.filter((i) => i.id !== id);
          state.selection.selectedIds = state.selection.selectedIds.filter((sid) => sid !== id);
          state.isModified = true;
        }),

      duplicateItem: (id) =>
        set((state) => {
          const item = state.items.find((i) => i.id === id);
          if (item) {
            const newItem = {
              ...item,
              id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
              x: item.x + 20,
              y: item.y + 20,
            };
            state.items.push(newItem);
            state.selection.selectedIds = [newItem.id];
            state.isModified = true;
          }
        }),

      moveItemLayer: (id, direction) =>
        set((state) => {
          const idx = state.items.findIndex((i) => i.id === id);
          if (idx === -1) return;
          const item = state.items[idx];
          if (direction === 'up' && idx < state.items.length - 1) {
            state.items[idx] = state.items[idx + 1];
            state.items[idx + 1] = item;
          } else if (direction === 'down' && idx > 0) {
            state.items[idx] = state.items[idx - 1];
            state.items[idx - 1] = item;
          } else if (direction === 'top') {
            state.items.splice(idx, 1);
            state.items.push(item);
          } else if (direction === 'bottom') {
            state.items.splice(idx, 1);
            state.items.unshift(item);
          }
        }),

      selectItem: (id, multi = false) =>
        set((state) => {
          if (multi) {
            if (state.selection.selectedIds.includes(id)) {
              state.selection.selectedIds = state.selection.selectedIds.filter((sid) => sid !== id);
            } else {
              state.selection.selectedIds.push(id);
            }
          } else {
            state.selection.selectedIds = [id];
          }
          state.selection.isMultiSelect = state.selection.selectedIds.length > 1;
        }),

      selectAll: () =>
        set((state) => {
          state.selection.selectedIds = state.items.map((i) => i.id);
          state.selection.isMultiSelect = state.selection.selectedIds.length > 1;
        }),

      clearSelection: () =>
        set((state) => {
          state.selection.selectedIds = [];
          state.selection.isMultiSelect = false;
        }),

      removeSelected: () =>
        set((state) => {
          state.items = state.items.filter((i) => !state.selection.selectedIds.includes(i.id));
          state.selection.selectedIds = [];
          state.isModified = true;
        }),

      updateRoomConfig: (updates) =>
        set((state) => {
          Object.assign(state.roomConfig, updates);
          state.isModified = true;
        }),

      setRoomId: (id) => set((state) => { state.roomId = id; }),
      setRoomName: (name) => set((state) => { state.roomName = name; state.isModified = true; }),

      setTool: (tool) => set((state) => { state.tool = tool; }),
      setZoom: (zoom) => set((state) => { state.zoom = Math.min(4, Math.max(0.1, zoom)); }),
      setPan: (x, y) => set((state) => { state.panX = x; state.panY = y; }),
      resetView: () => set((state) => { state.zoom = 1; state.panX = 0; state.panY = 0; }),
      toggleGrid: () => set((state) => { state.showGrid = !state.showGrid; }),
      toggleSnap: () => set((state) => { state.snapToGrid = !state.snapToGrid; }),
      setViewMode: (mode) => set((state) => { state.viewMode = mode; }),

      pushHistory: () =>
        set((state) => {
          const entry: HistoryEntry = {
            items: JSON.parse(JSON.stringify(state.items)),
            roomConfig: JSON.parse(JSON.stringify(state.roomConfig)),
          };
          state.history = state.history.slice(0, state.historyIndex + 1);
          state.history.push(entry);
          if (state.history.length > 50) state.history.shift();
          state.historyIndex = state.history.length - 1;
        }),

      undo: () =>
        set((state) => {
          if (state.historyIndex > 0) {
            state.historyIndex--;
            const entry = state.history[state.historyIndex];
            state.items = entry.items;
            state.roomConfig = entry.roomConfig;
            state.isModified = true;
          }
        }),

      redo: () =>
        set((state) => {
          if (state.historyIndex < state.history.length - 1) {
            state.historyIndex++;
            const entry = state.history[state.historyIndex];
            state.items = entry.items;
            state.roomConfig = entry.roomConfig;
            state.isModified = true;
          }
        }),

      toggleFurnitureSidebar: () => set((state) => { state.showFurnitureSidebar = !state.showFurnitureSidebar; }),
      togglePropertiesPanel: () => set((state) => { state.showPropertiesPanel = !state.showPropertiesPanel; }),
      toggleLayersPanel: () => set((state) => { state.showLayersPanel = !state.showLayersPanel; }),
      toggleAIPanel: () => set((state) => { state.showAIPanel = !state.showAIPanel; }),
      setSaving: (saving) => set((state) => { state.isSaving = saving; }),
      setModified: (modified) => set((state) => { state.isModified = modified; }),

      loadRoom: (items, config, id, name) =>
        set((state) => {
          state.items = items;
          state.roomConfig = config;
          state.roomId = id;
          state.roomName = name;
          state.isModified = false;
          state.history = [{ items: JSON.parse(JSON.stringify(items)), roomConfig: JSON.parse(JSON.stringify(config)) }];
          state.historyIndex = 0;
        }),
    }))
  )
);

// Auth store
type User = {
  id: string;
  email: string;
  name: string;
  avatar: string | null;
  plan: 'free' | 'pro' | 'enterprise';
};

type AuthState = {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
};

type AuthActions = {
  setUser: (user: User) => void;
  setToken: (token: string) => void;
  logout: () => void;
  setLoading: (loading: boolean) => void;
};

export const useAuthStore = create<AuthState & AuthActions>()(
  immer((set) => ({
    user: null,
    token: typeof window !== 'undefined' ? localStorage.getItem('aether_token') : null,
    isAuthenticated: false,
    isLoading: true,

    setUser: (user) => set((state) => { state.user = user; state.isAuthenticated = true; state.isLoading = false; }),
    setToken: (token) => {
      if (typeof window !== 'undefined') localStorage.setItem('aether_token', token);
      set((state) => { state.token = token; });
    },
    logout: () => {
      if (typeof window !== 'undefined') localStorage.removeItem('aether_token');
      set((state) => { state.user = null; state.token = null; state.isAuthenticated = false; });
    },
    setLoading: (loading) => set((state) => { state.isLoading = loading; }),
  }))
);
