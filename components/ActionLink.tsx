"use client";

import type { ReactNode } from "react";
import { LINKS, type FormLinkKey } from "@/lib/content";
import { useToast } from "./SiteInteractiveProvider";

interface ActionLinkProps {
  formKey: FormLinkKey;
  className?: string;
  id?: string;
  children: ReactNode;
}

export function ActionLink({
  formKey,
  className,
  id,
  children,
}: ActionLinkProps) {
  const { showToast } = useToast();
  const url = LINKS[formKey];

  if (url) {
    return (
      <a
        id={id}
        className={className}
        href={url}
        target="_blank"
        rel="noopener noreferrer"
      >
        {children}
      </a>
    );
  }

  return (
    <a
      id={id}
      className={className}
      href="#"
      onClick={(e) => {
        e.preventDefault();
        showToast();
      }}
    >
      {children}
    </a>
  );
}
