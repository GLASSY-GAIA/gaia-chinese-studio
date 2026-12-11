import { ExtensionGuide } from "@/components/video/ExtensionGuide";

/**
 * Non-default workspaces render this page in the browser only (the shell waits for the stored
 * workspace), so the server-side instant-navigation check has nothing to validate here.
 */
export const instant = false;

export default function ExtensionPage() {
  return <ExtensionGuide />;
}
