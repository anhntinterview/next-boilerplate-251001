import { Avatar, AvatarFallback, AvatarImage } from "@/components/avatar";
import { initials } from "@/lib/initials";

export function Auth0Avatar(props: { name?: string; picture?: string }) {
  return (
    <Avatar className="size-11">
      {props.picture && <AvatarImage src={props.picture} alt={props.name} />}
      {props.name && (
        <AvatarFallback className="hover:bg-neutral-hover">
          {initials(props.name)}
        </AvatarFallback>
      )}
    </Avatar>
  );
}
