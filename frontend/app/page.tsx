"use client"

import Image from "next/image";
import { useState, useEffect } from "react";

export default function Home() {
  const [subject, setSubject] = useState("physics")
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);

  async function handleDownload(e: React.FormEvent) {
    e.preventDefault()
    try {
      const blob = await getWorksheet();
      const url = URL.createObjectURL(blob);
      setPdfUrl(url);
    } catch (e) {
      console.error(e);
    }
  }

  async function getWorksheet() {
    const res = await fetch(`https://chappymanyebeajoerogan-pastpaperpopper.hf.space/worksheet/${subject}`, {cache: "no-store"})
    if (!res.ok) {
      throw new Error("failed to fetch");
    }

    return await res.blob();
  }

  return (
    <div className="w-full flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <div className="flex flex-1 w-full flex-col">
          <div className="flex items-center justify-center bg-red-500">
            <h1>Past paper popper</h1>
          </div>
          <div className="flex flex-row flex-1">
            <div className="flex flex-col flex-1 bg-blue-500">
              <form className="flex flex-col" onSubmit={handleDownload}>
                <label>Select a subject</label>
                <select value={subject} onChange={(e) => setSubject(e.target.value)}>
                  <option value="physics">Physics</option>
                  <option value="chemistry">Chemistry</option>
                </select>
                <button type="submit" className="border">Worksheet</button>
              </form>
            </div>
            <div className="flex flex-col flex-1 bg-green-500">
              { pdfUrl ? 
                <iframe src={pdfUrl} className="w-full h-[80vh]"/>
                :
                <p></p>
              }
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
