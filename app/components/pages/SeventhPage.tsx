"use client";

import Image from "next/image";
import React, { useRef, useState } from "react";

import { uploadToCloudinary } from "../../lib/cloudinary/uploadtocloudinary";
import { createGift } from "../../lib/gifts/createAndGetGifts";

const questions = [
  { question: "Bi Ymr Necklace Avhu Hoyuland?", images: ["/Initial.jpg", "/Ring.jpg"] },
  { question: "Ymr matching Hoodie avhu?", images: ["/Hoodie1.jpg", "/Hoodie2.jpg"] },
];

type Pick = { question: string; images: string[]; src: string };

const nameOf = (src: string) => src.slice(1).replace(/\.[^.]+$/, "");

const uploads = new Map<string, Promise<string>>(); 

const upload = (src: string) => {
  let url = uploads.get(src);

  if (!url) {
    url = (async () => {
      const res = await fetch(src);
      if (!res.ok) throw new Error(`Couldn't find ${src} in the public folder`);

      const blob = await res.blob();
      const file = new File([blob], src.slice(1), { type: blob.type });

      return (await uploadToCloudinary(file)).secure_url as string;
    })();

    uploads.set(src, url);
    url.catch(() => uploads.delete(src)); // lets "Try saving again" work
  }

  return url;
};

// uploads both pictures, then saves the gift and which one she chose
const savePick = async ({ question, images, src }: Pick) => {
  const options = await Promise.all(
    images.map(async (image) => ({ name: nameOf(image), image: await upload(image) })),
  );

  await createGift({ question, options, selectedOption: nameOf(src) });
};

export const SeventhPage = ({ setPage }: { setPage: (page: number) => void }) => {
  const [picks, setPicks] = useState<string[]>([]); // the pictures she chose
  const [saving, setSaving] = useState(0);
  const [failed, setFailed] = useState<Pick[]>([]);
  const locked = useRef(-1); // stops a double tap saving twice

  const current = picks.length;
  const finished = current >= questions.length;

  // saves in the background so she doesn't have to wait
  const save = async (pick: Pick) => {
    setSaving((n) => n + 1);
    try {
      await savePick(pick);
    } catch (error) {
      console.error("SAVE PICK ERROR:", error);
      setFailed((list) => [...list, pick]);
    } finally {
      setSaving((n) => n - 1);
    }
  };

  const choose = (src: string) => {
    if (locked.current === current) return;
    locked.current = current;

    save({ ...questions[current], src });
    setPicks([...picks, src]);
  };

  const retry = () => {
    const list = failed;
    setFailed([]);
    list.forEach(save);
  };

  const restart = () => {
    locked.current = -1;
    setPicks([]);
  };

  return (
    <div className="flex w-full flex-col items-center justify-center px-6 mt-10 text-center text-white">
      {finished ? (
        <>
          <h1 className="text-3xl md:text-5xl italic mb-6">You picked ♡</h1>

          <div className="grid w-full max-w-2xl grid-cols-2 gap-3">
            {picks.map((src, i) => (
              <div key={i} className="relative aspect-square overflow-hidden rounded-xl bg-white">
                <Image src={src} alt={`Choice ${i + 1}`} fill sizes="(max-width: 768px) 50vw, 330px" className="object-contain" />
              </div>
            ))}
          </div>

          <p className="mt-4 italic">
            {saving > 0 ? "Saving..." : failed.length > 0 ? "Some didn't save" : "Saved ♡"}
          </p>

          {saving === 0 && failed.length > 0 && (
            <button onClick={retry} className="mt-2 cursor-pointer underline italic">
              Try saving again
            </button>
          )}

          <button onClick={restart} className="mt-6 cursor-pointer underline italic">
            Choose again ↻
          </button>
        </>
      ) : (
        <>
          <p className="text-sm mb-3">
            {current + 1} / {questions.length}
          </p>

          <h1 className="text-3xl md:text-5xl italic mb-6">
            {questions[current].question}
          </h1>

          <div className="grid w-full max-w-sm grid-cols-1 gap-4 md:max-w-3xl md:grid-cols-2">
            {questions[current].images.map((src, i) => (
              <button
                key={`${current}-${i}`}
                onClick={() => choose(src)}
                aria-label={`Choice ${i + 1}`}
                className="relative aspect-square cursor-pointer overflow-hidden rounded-xl border-4 border-white bg-white shadow-lg transition-transform active:scale-95"
              >
                <Image src={src} alt="" fill sizes="(max-width: 768px) 100vw, 380px" className="object-contain" />
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
};