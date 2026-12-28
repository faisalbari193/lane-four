"use client";

import { useState } from "react";
import { useBooking } from "./booking";

type Errors = { name?: string; email?: string };

export function TrialForm() {
  const { choice } = useBooking();
  const [errors, setErrors] = useState<Errors>({});
  const [done, setDone] = useState(false);

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const next: Errors = {};
    if (!String(data.get("name")).trim()) next.name = "Enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(String(data.get("email")))) next.email = "Enter an email like name@example.com.";
    setErrors(next);
    const first = Object.keys(next)[0];
    if (first) (form.elements.namedItem(first) as HTMLInputElement).focus();
    else setDone(true); // Demo only: connect an API route or form service here.
  }

  return (
    <section id="trial" className="gutter section-y bg-float text-white">
      <h2>Try one lesson before you decide</h2>
      {done ? (
        <p role="status" className="mt-6 text-title font-semibold lg:mt-9">The form works. This is a demo, so nothing was sent.</p>
      ) : (
        <form noValidate onSubmit={submit} className="mt-6 lg:mt-9">
          {choice && <p role="status" className="mb-4 text-title font-semibold">Your class: {choice}</p>}
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start">
            <Field name="name" label="Your name" autoComplete="name" error={errors.name} />
            <Field name="email" label="Email" type="email" autoComplete="email" error={errors.email} />
            <button type="submit" className="h-15 rounded-full bg-deep px-7 text-label font-semibold hover:bg-white hover:text-deep focus-visible:outline-white lg:mt-9">Book a trial lesson</button>
          </div>
        </form>
      )}
    </section>
  );
}

function Field({ name, label, error, ...input }: { name: string; label: string; error?: string } & React.ComponentProps<"input">) {
  return (
    <div className="lg:w-95">
      <label htmlFor={name} className="block text-label font-semibold">{label}</label>
      <input
        id={name} name={name} required aria-invalid={!!error} aria-describedby={error ? `${name}-error` : undefined}
        className="mt-2 block h-15 w-full rounded-[14px] bg-white px-5 text-deep outline-offset-2 focus-visible:outline-white"
        {...input}
      />
      {error && <p id={`${name}-error`} className="mt-2 text-label font-semibold">{error}</p>}
    </div>
  );
}
