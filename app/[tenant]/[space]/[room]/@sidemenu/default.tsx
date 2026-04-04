// Default fallback for the @sidemenu parallel route slot.
// Required by Next.js App Router — without this, soft navigation to any route
// that doesn't have an explicit @sidemenu match causes the slot to become
// unresolvable, breaking the three-panel layout and rendering children unstyled.
// The [...catchAll]/page.tsx handles all real renders; this just prevents the 404.
const SidemenuDefault = () => null;

export default SidemenuDefault;
