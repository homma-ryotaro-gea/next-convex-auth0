"use client";

import { useMutation, useQuery } from "convex/react";
import { useState } from "react";
import { api } from "../../convex/_generated/api";

export default function Home() {
  // タスク一覧
  const tasks = useQuery(api.tasks.get);
  // タスク作成
  const create = useMutation(api.tasks.create);

  const [text, setText] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    create({ text });
    setText("");
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24">
      {tasks?.map((task) => (
        <div key={task._id}>
          <h1 className="text-white">{task.text}</h1>
        </div>
      ))}

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="border"
        />
        <button type="submit">Create</button>
      </form>
    </main>
  );
}
