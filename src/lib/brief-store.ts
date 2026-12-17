"use client";

import { useSyncExternalStore } from "react";

const STORAGE_KEY = "demeure_selected_materials";
const EVENT_NAME = "demeure-brief-change";
const EMPTY: string[] = [];

let cachedRaw: string | null = null;
let cachedList: string[] = EMPTY;

function readMaterials(): string[] {
  if (typeof window === "undefined") return EMPTY;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) return cachedList;
    cachedRaw = raw;
    if (!raw) {
      cachedList = EMPTY;
      return cachedList;
    }
    const parsed = JSON.parse(raw);
    cachedList = Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === "string") : EMPTY;
    return cachedList;
  } catch {
    return EMPTY;
  }
}

export function setSelectedMaterials(materials: string[]) {
  if (typeof window === "undefined") return;
  const unique = Array.from(new Set(materials));
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(unique));
  window.dispatchEvent(new Event(EVENT_NAME));
}

export function toggleSelectedMaterial(name: string) {
  const current = readMaterials();
  const next = current.includes(name)
    ? current.filter((m) => m !== name)
    : [...current, name];
  setSelectedMaterials(next);
}

function subscribe(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  const handler = () => callback();
  window.addEventListener(EVENT_NAME, handler);
  window.addEventListener("storage", handler);
  return () => {
    window.removeEventListener(EVENT_NAME, handler);
    window.removeEventListener("storage", handler);
  };
}

export function useSelectedMaterials(): string[] {
  return useSyncExternalStore(subscribe, readMaterials, () => EMPTY);
}
