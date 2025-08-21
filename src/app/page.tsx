"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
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
    <>
      <div className="flex flex-col gap-4">
        {!tasks ? (
          <div className="flex justify-center items-center h-full">
            <p>Loading...</p>
          </div>
        ) : (
          tasks?.map((task) => (
            <Card key={task._id}>
              <CardContent>
                <p>{task.text}</p>
              </CardContent>
            </Card>
          ))
        )}
      </div>

      <form
        onSubmit={handleSubmit}
        className="flex gap-2 mt-4 items-center flex-col justify-center"
      >
        <Input
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="max-w-sm"
        />
        <Button variant={"outline"}>Create</Button>
      </form>
    </>
  );
}
