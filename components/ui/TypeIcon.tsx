import {
  LinkedInIcon,
  MailIcon,
  PackageIcon,
  UserIcon,
} from "@/components/ui/icons";
import type { TextTypeIcon } from "@/lib/text-types";

type TypeIconProps = {
  icon: TextTypeIcon;
  className?: string;
};

export function TypeIcon({ icon, className }: TypeIconProps) {
  switch (icon) {
    case "linkedin":
      return <LinkedInIcon className={className} />;
    case "package":
      return <PackageIcon className={className} />;
    case "user":
      return <UserIcon className={className} />;
    case "mail":
    default:
      return <MailIcon className={className} />;
  }
}
