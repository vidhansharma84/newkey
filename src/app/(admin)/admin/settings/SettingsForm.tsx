"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type Setting = { id: string; key: string; value: string };

export default function SettingsForm({ initialSettings }: { initialSettings: Setting[] }) {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [settings, setSettings] = useState<Setting[]>(initialSettings);
  const [newKey, setNewKey] = useState("");
  const [newValue, setNewValue] = useState("");

  function updateSetting(index: number, value: string) {
    setSettings((prev) => prev.map((s, i) => (i === index ? { ...s, value } : s)));
  }

  function addSetting() {
    if (!newKey.trim()) return;
    setSettings((prev) => [...prev, { id: "", key: newKey.trim(), value: newValue }]);
    setNewKey("");
    setNewValue("");
  }

  function removeSetting(index: number) {
    setSettings((prev) => prev.filter((_, i) => i !== index));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError("");
    setSuccess("");

    try {
      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          settings: settings.map((s) => ({ key: s.key, value: s.value })),
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        setError(data.error || "Failed to save settings");
        return;
      }

      setSuccess("Settings saved successfully");
      router.refresh();
    } catch {
      setError("Failed to save settings");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-gray-100 p-6 space-y-6">
      {error && (
        <div className="p-3 rounded-xl bg-red-50 border border-red-100 text-sm text-red-600">{error}</div>
      )}
      {success && (
        <div className="p-3 rounded-xl bg-green-50 border border-green-100 text-sm text-green-600">{success}</div>
      )}

      <div className="space-y-4">
        {settings.map((setting, index) => (
          <div key={setting.key} className="flex items-start gap-3">
            <div className="flex-shrink-0 w-48">
              <label className="block text-sm font-medium text-gray-700 py-2.5">{setting.key}</label>
            </div>
            <div className="flex-1">
              <textarea
                value={setting.value}
                onChange={(e) => updateSetting(index, e.target.value)}
                rows={setting.value.length > 100 ? 3 : 1}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/30 outline-none resize-none"
              />
            </div>
            <button
              type="button"
              onClick={() => removeSetting(index)}
              className="flex-shrink-0 p-2.5 text-gray-400 hover:text-red-500 transition-colors"
            >
              <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        ))}

        {settings.length === 0 && (
          <p className="text-sm text-gray-400 text-center py-4">No settings yet. Add one below.</p>
        )}
      </div>

      {/* Add new setting */}
      <div className="pt-4 border-t border-gray-100">
        <p className="text-sm font-medium text-gray-700 mb-3">Add New Setting</p>
        <div className="flex items-end gap-3">
          <div className="flex-shrink-0 w-48">
            <label className="block text-xs text-gray-500 mb-1">Key</label>
            <input
              type="text"
              value={newKey}
              onChange={(e) => setNewKey(e.target.value)}
              placeholder="setting_key"
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/30 outline-none"
            />
          </div>
          <div className="flex-1">
            <label className="block text-xs text-gray-500 mb-1">Value</label>
            <input
              type="text"
              value={newValue}
              onChange={(e) => setNewValue(e.target.value)}
              placeholder="Setting value"
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/30 outline-none"
            />
          </div>
          <button
            type="button"
            onClick={addSetting}
            className="flex-shrink-0 px-4 py-2.5 rounded-xl border border-gray-200 text-sm font-medium text-gray-600 hover:bg-gray-50 transition-all"
          >
            Add
          </button>
        </div>
      </div>

      <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
        <button
          type="submit"
          disabled={saving}
          className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-semibold hover:from-cyan-600 hover:to-blue-700 shadow-md shadow-cyan-500/20 transition-all disabled:opacity-50"
        >
          {saving ? "Saving..." : "Save Settings"}
        </button>
      </div>
    </form>
  );
}
