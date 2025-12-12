import { Badge } from "@/components/ui/badge";

export default function ProductTags({ tags }: { tags: string[] }) {
  return (
    <div className="flex items-center gap-2 overflow-x-auto md:flex-wrap">
      {tags.map((tag) => (
        <Badge key={tag} variant={"outline"}>
          {tag}
        </Badge>
      ))}
    </div>
  );
}
