import { Avatar } from "@heroui/react";

export default function UserProfile({ name, avatarUrl }: { name: string; avatarUrl: string }) {
  return (
    <div className="flex items-center gap-4">
      <Avatar src={avatarUrl} />
      <p>{name}</p>
    </div>
  );
}
