"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { formatPhoneInput, PHONE_PATTERN, PHONE_TITLE } from "@/lib/phone";

const FIELDS = [
  { name: "name", label: "Name", required: true, type: "text" },
  { name: "phone", label: "Phone", required: true, type: "tel", placeholder: "(999) 999-9999" },
  { name: "email", label: "Email", required: true, type: "email" },
  { name: "hear", label: "How did you hear about us?", required: true, type: "text" },
  { name: "message", label: "Message", required: true, type: "textarea" },
] as const;

export default function LegacyContactForm() {
  const router = useRouter();
  const [phone, setPhone] = useState("");

  return (
    <form
      className="mt-10 lg:mt-12 rounded-3xl bg-white border border-[#849481]/35 shadow-[0_24px_50px_-24px_rgba(32,63,57,0.4)] p-6 sm:p-8 lg:p-10 grid grid-cols-1 sm:grid-cols-2 gap-5"
      onSubmit={(event) => {
        event.preventDefault();
        router.push("/thank-you");
      }}
    >
      {FIELDS.map((field) => (
        <label key={field.name} className={field.type === "textarea" ? "sm:col-span-2 block" : "block"}>
          <span className="block text-xs font-bold uppercase tracking-wider text-[#203F39]">
            {field.label}
            {field.required ? " *" : ""}
          </span>
          {field.type === "textarea" ? (
            <textarea
              name={field.name}
              required
              rows={6}
              className="mt-1.5 w-full px-3.5 py-2.5 rounded-lg bg-[#FBF8F3] border border-[#849481]/40 focus:border-[#BF754C] focus:ring-2 focus:ring-[#BF754C]/20 focus:outline-none text-sm text-[#26302E]"
            />
          ) : field.name === "phone" ? (
            <input
              name={field.name}
              type="tel"
              required
              inputMode="tel"
              autoComplete="tel"
              placeholder="(999) 999-9999"
              pattern={PHONE_PATTERN}
              title={PHONE_TITLE}
              value={phone}
              onChange={(event) => setPhone(formatPhoneInput(event.target.value))}
              className="mt-1.5 w-full px-3.5 py-2.5 rounded-lg bg-[#FBF8F3] border border-[#849481]/40 focus:border-[#BF754C] focus:ring-2 focus:ring-[#BF754C]/20 focus:outline-none text-sm text-[#26302E]"
            />
          ) : (
            <input
              name={field.name}
              type={field.type === "email" ? "email" : "text"}
              required
              className="mt-1.5 w-full px-3.5 py-2.5 rounded-lg bg-[#FBF8F3] border border-[#849481]/40 focus:border-[#BF754C] focus:ring-2 focus:ring-[#BF754C]/20 focus:outline-none text-sm text-[#26302E]"
            />
          )}
        </label>
      ))}
      <p className="sm:col-span-2 text-xs font-bold uppercase tracking-wider text-[#203F39]">CAPTCHA</p>
      <button
        type="submit"
        className="btn-copper sm:col-span-2 justify-self-center mt-2 px-8 py-3.5 rounded-xl text-white text-sm font-extrabold uppercase tracking-wider"
      >
        Submit
      </button>
    </form>
  );
}
