import { useState } from "react";
import { Plus, X, Ghost } from "lucide-react";

import parseDomain from "@/utils/siteParser";

function Card({ icon, heading, content, dispatcher, selector, deleter }) {
  const [input, setInput] = useState("");

  const handleInputChange = (e) => {
    setInput(e.target.value);
  };

  const handleAdd = () => {
    if (input.trim() !== "") {
      const cleanedDomain = parseDomain(input.trim());
      if (cleanedDomain) {
        dispatcher(cleanedDomain);
        setInput("");
      }
    }
  };

  return (
    <div className="flex flex-col h-full gap-3 md:gap-4">
      <h2 className="text-xl sm:text-2xl items-center flex gap-2.5 sm:gap-3 text-text tracking-tight font-bold">
        {icon}
        {heading}
      </h2>

      <p className="text-sm text-text-soft leading-relaxed text-left">
        {content}
      </p>

      <div className="flex flex-col max-h-44 sm:max-h-52 items-center overflow-auto gap-2 mb-4 sm:mb-6 pr-1">
        {selector.length !== 0 ? (
          selector.map((item, idx) => (
            <div
              key={idx}
              className="w-full flex items-center justify-between rounded-xl border border-border-default bg-surface-muted px-3.5 py-2.5 sm:py-3 text-sm sm:text-base font-medium text-text transition-colors duration-200 hover:bg-surface-soft"
            >
              <a
                href={`https://www.${item}`}
                target="_blank"
                rel="noreferrer"
                className="truncate max-w-[80%] hover:text-brand transition-colors"
              >
                {item}
              </a>
              <button
                className="text-text-soft hover:text-danger transition-colors p-1 cursor-pointer"
                onClick={() => {
                  deleter(item);
                }}
              >
                <X className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            </div>
          ))
        ) : (
          <Empty />
        )}
      </div>

      <div className="flex flex-col gap-2.5 mt-auto">
        <input
          type="text"
          className="w-full rounded-xl border border-border-default bg-surface-muted px-3.5 py-2.5 sm:py-3 text-sm sm:text-base text-text placeholder:text-text-disabled transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent"
          placeholder="Enter website (e.g. youtube.com)"
          value={input}
          onChange={handleInputChange}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              handleAdd();
            }
          }}
        />

        <button
          className="flex items-center justify-center gap-2 rounded-xl border-2 border-dashed border-border-default bg-surface-muted px-3 py-2.5 sm:py-3 text-sm font-semibold text-text-muted transition-colors hover:bg-surface-soft hover:text-brand hover:border-border-brand cursor-pointer"
          onClick={handleAdd}
        >
          <Plus className="w-4 h-4 sm:w-5 sm:h-5" /> Add Website
        </button>
      </div>
    </div>
  );
}

function Empty() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center p-2 mt-4 sm:mt-8">
      <GhostIllustration />
      <p className="text-xs sm:text-sm text-text-soft mt-1 text-center">
        Add a website below to get started.
      </p>
    </div>
  );
}

export function GhostIllustration() {
  return (
    <>
      <div className="p-2.5 sm:p-3 bg-surface-soft rounded-full mb-2 sm:mb-3">
        <Ghost
          className="w-6 h-6 sm:w-8 sm:h-8 text-brand"
          strokeWidth={1.75}
        />
      </div>
      <p className="text-base sm:text-lg font-semibold text-text-muted text-center">
        It's a ghost town in here
      </p>
    </>
  );
}

export default Card;