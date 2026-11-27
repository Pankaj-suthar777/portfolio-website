"use client";

import { useState } from "react";
import Image from "next/image";
import { FiBook } from "react-icons/fi";

export default function BookCover({ src }: { src?: string }) {
  const [failedSource, setFailedSource] = useState<string>();

  return (
    <div className="book-cover" aria-hidden="true">
      <FiBook size={20} />
      {src && src !== failedSource && (
        <Image
          src={src}
          alt=""
          width={60}
          height={77}
          unoptimized
          referrerPolicy="no-referrer"
          onError={() => setFailedSource(src)}
        />
      )}
    </div>
  );
}
