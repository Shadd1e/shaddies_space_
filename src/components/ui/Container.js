import { cx } from "./cx";

export default function Container({ as: Tag = "div", className, children, ...props }) {
  return (
    <Tag className={cx("mx-auto w-full max-w-container px-6", className)} {...props}>
      {children}
    </Tag>
  );
}
