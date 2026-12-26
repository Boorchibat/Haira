"use client";

import Image from "next/image";
import React, { useState } from "react";

// Write your letter here. Each line in quotes is one paragraph.
const letter = [
  "Dear Bumdaria,",
  "Чамтай танилцсанаасаа хойш би өөрийгөө өмнөхөөсөө тэс өөр хүн болж байгааг анзаарсан. Урьд нь би бүх зүйлд зөвхөн өөрийнхөө төлөө, өөрийгөө аз жаргалтай байлгахын тулд л хичээдэг байсан. Харин чамтай танилцсанаас хойш илүү ихийг бүтээж, өөрийгөө улам хөгжүүлж, илүү сайн хүн болохыг хүсдэг болсон. Учир нь би зөвхөн өөрийнхөө төлөө биш, харин бид хоёрын хамтдаа мөрөөддөг тэр сайхан амьдралыг чамдаа бэлэглэхийн төлөө хичээхийг хүсдэг болсон.",
  "Биднийг анх OmeTV-ээр танилцахад л чи миний ойлголцож, дотносож чадах онцгой хүн юм шиг санагдсан. Тэр үед миний мэдэрсэн зүйл ямар зөв байсныг одоо улам их ойлгож байна. Чамтай хамт өнгөрүүлсэн хором бүр миний амьдралын хамгийн аз жаргалтай, хамгийн нандин мөчүүд байдаг. Орой шөнө чамтай хамт паркаар алхаж байсан үеэ бодох бүрд одоо ч инээмсэглэдэг. Ээжээсээ болоод жаахан айж байсан ч тэр мөч Монголд өнгөрүүлсэн миний хамгийн сайхан дурсамжуудын нэг хэвээр үлдсэн.",
  "Чамтай үерхэх надад хэзээ ч хэцүү байгаагүй. Харин ч чамайг миний амьдралд байгаад өдөр бүр талархдаг. Одоохондоо бид хоёр хол зайтай байгаа ч энэ зай миний чамайг гэх сэтгэлийг өчүүхэн ч өөрчилж чадахгүй. Чам шиг хүнийг хайрлаж, чам шиг бүсгүйг найз охиноо гэж дуудах боломжтой байхад би юунд ч гомдоллохгүй.",
  "Энэ зун бид хоёр аль болох их цагийг хамтдаа өнгөрүүлж, хамтдаа олон сайхан дурсамж бүтээхийг үнэхээр хүсэж байна. Бас чамайг энэ зун бидэнтэй хамт хөдөө явна гэж найдаж байгаа. Би аав, ээж хоёроороо зөвшөөрүүлсэн шүү. Чамайг гэр бүлийнхэнтэйгээ танилцуулахыг маш их хүсэж байна. Учир нь би чамайг зүгээр нэг өнөөдрийнхөө амьдралд байлгахыг хүсдэг хүн гэж биш, харин ирээдүйгээ хамт бүтээж, нэг өдөр гэрлэхийг хүсдэг хүнээ гэж хардаг.",
  "Нэг л өдөр чамайг Парисын гудамжаар хөтлөлцөөд алхаж, Мальдивын далайн эрэг дээр хамт нар жаргахыг харж, дэлхийн хамгийн сайхан газруудаар хамтдаа аялахыг хүсдэг. Гэхдээ миний хувьд хамгийн чухал нь хаана очих, юу үзэхдээ биш, харин тэр бүх мөчийг чамтайгаа хамт өнгөрүүлэхэд байгаа юм. Би чамдаа хүссэн бүхнээ хийж, мөрөөдлөө биелүүлж, санаа зовох зүйл багатай, хайр дүүрэн, тав тухтай амьдрал бэлэглэхийн төлөө өдөр бүр хичээх болно.",
  "Би чамд үнэхээр их хайртай, Бундарья минь. Чамтай учирсан нь миний амьдралд тохиолдсон хамгийн сайхан зүйлсийн нэг. Хэрвээ амьдралаа дахин эхлүүлэх боломж олдсон ч би чамтай яг л тэр өдөр, яг л тэр OmeTV дээр дахин танилцахыг сонгоно. Чамтай учирсандаа би хэзээ ч харамсахгүй. Харин ч чамайг олж учирсандаа үргэлж талархаж явах болно. ❤️",
  "Bi Dandal chamd hairtaishv haira, I love you❤️"
];

export const ThirdPage = ({ setPage }: { setPage: (page: number) => void }) => {
  const [opened, setOpened] = useState(false);

  return (
    <div className="w-full shrink-0 flex justify-center">
      <div className="flex flex-col items-center text-center px-6">
        <p className="text-white tracking-[0.3em] text-xs mb-5">
          DECEMBER 25, 2026
        </p>

        <h1 className="text-4xl md:text-6xl italic text-white mb-3">
          Chamd neg letter bi bichsn ♡
        </h1>

        {/* ENVELOPE */}
        <div
          className={`relative w-72 h-48 md:w-96 md:h-64 transition-all duration-1000 ${
            opened ? "mt-52 md:mt-72" : "mt-8"
          }`}
        >
          {/* LETTER */}
          <div
            className={`absolute left-1/2 -translate-x-1/2 w-[88%] bg-[#FFFDF7] rounded-sm shadow-xl transition-all duration-1000 ease-in-out ${
              opened
                ? "h-[180%] -translate-y-48 md:-translate-y-64 z-20"
                : "h-[90%] translate-y-2 z-0"
            }`}
          >
            {opened && (
              // scrolling inside the letter doesn't move the background
              <div
                className="h-full overflow-y-auto overscroll-contain p-5 text-left font-serif"
                onWheel={(e) => e.stopPropagation()}
                onTouchMove={(e) => e.stopPropagation()}
              >
                {letter.map((paragraph, i) => (
                  <p key={i} className="text-[#873F4D] text-normal mb-3">
                    {paragraph}
                  </p>
                ))}
              </div>
            )}
          </div>

          {/* ENVELOPE BASE */}
          <div className="absolute inset-0 rounded-lg shadow-2xl z-10 overflow-hidden">
            <div
              className="absolute inset-0"
              style={{
                clipPath: "polygon(0 0, 50% 55%, 100% 0, 100% 100%, 0 100%)",
                background: "#C8AE90",
              }}
            />
          </div>

          {/* ENVELOPE FLAP */}
          <div
            className={`absolute inset-x-0 top-0 h-1/2 pointer-events-none transition-transform duration-1000 ease-in-out ${
              opened ? "z-0" : "z-30"
            }`}
            style={{
              transformOrigin: "top center",
              transform: opened ? "rotateX(180deg)" : "rotateX(0deg)",
              clipPath: "polygon(0 0, 100% 0, 50% 100%)",
              background: "#D5BFA3",
            }}
          />

          {/* HEARTS + CLICK PROMPT */}
          {!opened && (
            <button
              onClick={() => setOpened(true)}
              className="absolute inset-0 z-40 cursor-pointer text-[#873F4D] font-serif italic text-sm"
            >
              <span className="absolute top-[52%] left-0 w-full flex justify-center gap-2">
                <Image src="/heart.svg" alt="" width={32} height={32} />
                <Image src="/heart.svg" alt="" width={32} height={32} />
              </span>

              <span className="absolute bottom-3 left-0 w-full">
                Tap to open ♡
              </span>
            </button>
          )}
        </div>

        {/* CLOSE LETTER */}
        {opened && (
          <div className="mt-4 flex flex-col items-center gap-2 text-white text-xs italic">
            <button onClick={() => setOpened(false)} className="cursor-pointer underline">
              Close letter ↻
            </button>
          </div>
        )}
      </div>
    </div>
  );
};