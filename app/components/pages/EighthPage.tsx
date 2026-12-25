"use client";

import React, { useEffect, useState } from "react";

export const EighthPage = ({ setPage }: { setPage: (page: number) => void }) => {
  const [photos, setPhotos] = useState<File[]>([]);
  const [previews, setPreviews] = useState<string[]>([]);
  const [status, setStatus] = useState("");

  useEffect(() => {
    return () => previews.forEach((url) => URL.revokeObjectURL(url));
  }, [previews]);

  const choosePhotos = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    setPhotos(files);
    setPreviews(files.map((file) => URL.createObjectURL(file)));
    setStatus("");
  };
  const sendPhotos = async () => {
    if (!navigator.canShare?.({ files: photos })) {
      setStatus("This browser can't send them. Text them to me ♡");
      return;
    }
    try {
      await navigator.share({ files: photos });
      setStatus("Thank you, my love ♡");
    } catch {
      setStatus("Not sent yet. Tap the button to try again");
    }
  };

  return (
    <div className="flex w-full flex-col items-center mt-[50px] justify-center px-6 text-center font-serif italic text-white">
      <h1 className="text-4xl md:text-6xl mb-3">Merry Christmas, Haira</h1>
      <p className="text-3xl md:text-4xl mb-8">I love you ♡</p>

      <div className="w-full max-w-md rounded-[2rem] border border-pink-200 bg-[#FFF5F6] p-6 shadow-2xl">
        <p className="mb-4 text-xl text-[#8A3B4B]">End Naded goy zurag yovulach gujin😏🙏</p>

        <label className="block cursor-pointer rounded-full border-2 border-dashed border-[#D9637F] py-4 text-[#8A3B4B]">
          Choose what photos you want to send me😏
          <input
            type="file"
            accept="image/*"
            multiple
            className="sr-only"
            onChange={choosePhotos}
          />
        </label>

        {previews.length > 0 && (
          <>
            <div className="mt-4 grid max-h-60 grid-cols-3 gap-2 overflow-y-auto">
              {previews.map((url, i) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={url}
                  src={url}
                  alt={`Photo ${i + 1}`}
                  className="aspect-square w-full rounded-xl object-cover"
                />
              ))}
            </div>

            <button
              onClick={sendPhotos}
              className="mt-4 w-full cursor-pointer rounded-full bg-[#8A3B4B] py-3 text-white"
            >
              Send to me ♡
            </button>
          </>
        )}

        {status && <p className="mt-3 text-[#8A3B4B]">{status}</p>}
      </div>

      <button onClick={() => setPage(0)} className="mt-6 cursor-pointer underline">
        Start again ↻
      </button>
    </div>
  );
};