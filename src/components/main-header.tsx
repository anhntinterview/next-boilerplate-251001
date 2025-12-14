import { cn } from "@/lib/cn";
import { BodyText, Caption, Heading } from "./typography";

export function MainHeader(props: {
  className?: string;
  icon?: React.ReactNode;
  caption?: React.ReactNode;
  title: React.ReactNode;
  body: React.ReactNode;
  action?: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "my-8 flex flex-wrap justify-between gap-6 md:flex-nowrap",
        props.className,
      )}
    >
      <div className="flex flex-col">
        {(props.icon || props.caption) && (
          <div className="mb-2 space-y-2">
            {props.icon}
            {props.caption && <Caption gutterBottom>{props.caption}</Caption>}
          </div>
        )}

        <Heading level={1} gutterBottom>
          {props.title}
        </Heading>

        <BodyText size="lg">{props.body}</BodyText>
      </div>

      {props.action && <div className="self-end">{props.action}</div>}
    </div>
  );
}
