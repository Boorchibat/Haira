"use client";

import React, { useEffect, useRef, useState } from "react";
// use the same Cloudinary path that works in SeventhPage
import { uploadToCloudinary } from "../../lib/cloudinary/uploadtocloudinary";
import { createPhoto } from "../../lib/photos/createAndGetPhotos";

export const EighthPage = ({ setPage }: { setPage: (page: number) => void }) => {
  const [photos, setPhotos] = useState<File[]>([]);
  const [previews, setPreviews] = useState<string[]>([]);
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);
  const saved = useRef(new Set<File>()); // so a retry doesn't send twice

  useEffect(() => {
    return () => previews.forEach((url) => URL.revokeObjectURL(url));
  }, [previews]);

  const choosePhotos = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    setPhotos(files);
    setPreviews(files.map((file) => URL.createObjectURL(file)));
    setStatus("");
  };

  // uploads each photo to Cloudinary, then saves its link in MongoDB
  const sendPhotos = async () => {
    if (sending) return;
    setSending(true);

    let failed = 0;

    for (const [i, file] of photos.entries()) {
      if (saved.current.has(file)) continue;
      setStatus(`Sending ${i + 1} of ${photos.length}...`);

      try {
        const uploaded = await uploadToCloudinary(file);

        await createPhoto({
          url: uploaded.secure_url,
          publicId: uploaded.public_id,
          caption: "From Haira ♡",
        });

        saved.current.add(file);
      } catch (error) {
        console.error("SEND PHOTO ERROR:", error);
        failed++;
      }
    }

    setSending(false);
    setStatus(
      failed === 0
        ? "Thank you, my love ♡"
        : `${failed} didn't send. Tap the button to try again`,
    );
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
            disabled={sending}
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
              disabled={sending}
              className="mt-4 w-full cursor-pointer rounded-full bg-[#8A3B4B] py-3 text-white disabled:opacity-50"
            >
              {sending ? "Sending..." : "Send to me ♡"}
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