import { useState } from "react";

type CategoryRenamerProps = {
  onRename: (oldName: string, newName: string) => void;
};

export function CategoryRenamer({ onRename }: CategoryRenamerProps) {
  const [oldName, setOldName] = useState("");
  const [newName, setNewName] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onRename(oldName, newName);
    setNewName("");
    setOldName("");
  };

  const isDisabled =
    !oldName.trim() || !newName.trim() || oldName.trim() === newName.trim();

  return (
    <form onSubmit={handleSubmit}>
      <input
        className="border px-2 py-1 flex-1"
        type="text"
        placeholder="Old category"
        value={oldName}
        onChange={(e) => setOldName(e.target.value)}
      />
      <input
        className="border px-2 py-1 flex-1"
        type="text"
        placeholder="New Category"
        value={newName}
        onChange={(e) => setNewName(e.target.value)}
      />
      <button
        type="submit"
        className="border px-3 py-1 disabled:opacity-50 disabled:cursor-not-allowed"
        disabled={isDisabled}
      >
        Rename
      </button>
    </form>
  );
}
