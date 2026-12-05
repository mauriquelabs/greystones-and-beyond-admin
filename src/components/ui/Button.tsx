import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

import styles from "./Button.module.css";

type Variant = "primary" | "secondary" | "danger" | "ghost";

type CommonProps = {
  children: ReactNode;
  variant?: Variant;
  block?: boolean;
  className?: string;
};

type ButtonAsButton = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className"> & {
    href?: undefined;
  };

type ButtonAsLink = CommonProps & {
  href: string;
};

export function Button(props: ButtonAsButton | ButtonAsLink) {
  const classes = [
    styles.button,
    styles[props.variant ?? "primary"],
    props.block ? styles.block : "",
    props.className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  if ("href" in props && props.href) {
    return (
      <Link href={props.href} className={classes}>
        {props.children}
      </Link>
    );
  }

  const buttonProps = props as ButtonAsButton;
  return (
    <button
      type={buttonProps.type ?? "button"}
      className={classes}
      disabled={buttonProps.disabled}
      formAction={buttonProps.formAction}
      name={buttonProps.name}
      value={buttonProps.value}
      onClick={buttonProps.onClick}
    >
      {buttonProps.children}
    </button>
  );
}
