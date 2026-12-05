"use client";

import type { ReactNode } from "react";
import { useFormStatus } from "react-dom";

export function SubmitButton({ children, busy = "Menyimpan…", className = "action-button", disabled = false }: {
  children: ReactNode;
  busy?: string;
  className?: string;
  disabled?: boolean;
}) {
  const { pending } = useFormStatus();
  return <button className={className} type="submit" disabled={pending || disabled}>{pending ? busy : children}</button>;
}
