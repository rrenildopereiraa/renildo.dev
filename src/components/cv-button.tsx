import { IconDownload } from "@tabler/icons-react";
import Button from "./ui/button.tsx";

export function CvButton() {
  return (
    <Button
      size="sm"
      shape="pill"
      icon={<IconDownload className="w:4 h:4" aria-hidden="true" />}
      render={<a href="/cv.pdf" aria-label="Download CV as PDF" />}
      nativeButton={false}
    >
      Download CV
    </Button>
  );
}
