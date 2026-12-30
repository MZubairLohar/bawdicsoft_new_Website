"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Arrow } from "../Button";
import { FormAlert, SelectField, TextArea, TextField } from "./parts";

const categories = ["Artificial Intelligence", "Blockchain", "Cybersecurity", "DeFi", "Web Development"];

/** Sends form data, which is the format /api/blogs reads. */
export default function PostEditor() {
  const router = useRouter();
  const [problem, setProblem] = useState("");
  const [sending, setSending] = useState(false);

  const publish = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const words = String(data.get("content") || "").trim().split(/\s+/).length;
    data.set("readTime", `${Math.max(1, Math.ceil(words / 200))} min read`);
    setSending(true);
    setProblem("");
    try {
      const response = await fetch("/api/blogs", { method: "POST", body: data });
      const body = await response.json().catch(() => null);
      if (!response.ok) throw new Error(body?.error || "The article could not be published.");
      router.push(`/blogs/${body.blog.slug}`);
    } catch (error) {
      setProblem((error as Error).message);
      setSending(false);
    }
  };

  return (
    <form onSubmit={publish} className="mt-10 grid gap-5">
      <TextField label="Title" name="title" required maxLength={160} />
      <TextArea label="Summary" name="excerpt" required maxLength={300} rows={2} hint="Shown in the list and in search results." />
      <div className="grid gap-5 sm:grid-cols-2">
        <SelectField label="Category" name="category" required placeholder="Choose one" options={categories} />
        <TextField label="Author" name="author" required defaultValue="BawdicSoft Team" />
      </div>
      <TextArea label="Article" name="content" required rows={16} hint="Use # for headings and - for lists." />
      <div className="field">
        <label htmlFor="post-image">
          Cover image <span className="font-normal text-muted">(optional, up to 4 MB)</span>
        </label>
        <input id="post-image" name="image" type="file" accept="image/png,image/jpeg,image/webp" />
      </div>
      {problem && <FormAlert>{problem}</FormAlert>}
      <div>
        <button type="submit" disabled={sending} className="btn btn-primary">
          <span>{sending ? "Publishing" : "Publish"}</span>
          <span className="btn-arrow">
            <Arrow />
          </span>
        </button>
      </div>
    </form>
  );
}
