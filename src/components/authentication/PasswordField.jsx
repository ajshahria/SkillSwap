"use client";

import { useState } from "react";

export default function PasswordField({ hint, ...props }) {
  const [visible, setVisible] = useState(false);
  return (
    <div>
      <label htmlFor="password" className="text-sm font-medium text-ink">Password</label>
      <div className="relative mt-1.5">
        <input id="password" name="password" type={visible ? "text" : "password"} required aria-describedby={hint ? "password-hint" : undefined} className="field pr-16" {...props} />
        <button type="button" onClick={() => setVisible(!visible)} aria-pressed={visible} aria-label="Show password" className="absolute inset-y-0 right-0 cursor-pointer px-4 text-sm font-semibold text-muted-ink hover:text-ink">{visible ? "Hide" : "Show"}</button>
      </div>
      {hint && <p id="password-hint" className="mt-1.5 text-sm text-muted-ink">{hint}</p>}
    </div>
  );
}
