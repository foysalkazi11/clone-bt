# QuickNavigation Components

This directory contains a set of reusable navigation components that provide a professional and consistent look across different navigation interfaces in the application.

## Components Overview

### 1. NavigationContainer

The base container component that provides consistent styling, shadows, and layout for all navigation components.

**Props:**

- `children`: React nodes to render inside the container
- `className`: Additional CSS classes
- `style`: Custom inline styles
- `maxHeight`: Maximum height of the container (default: "80vh")
- `minWidth`: Minimum width of the container (default: "18.75rem")

**Usage:**

```tsx
import { NavigationContainer } from "./components";

<NavigationContainer maxHeight="70vh" minWidth="20rem">
  {/* Your navigation content */}
</NavigationContainer>;
```

### 2. NavigationHeader

A consistent header component for navigation panels with optional close button.

**Props:**

- `title`: Header title text
- `icon`: FontAwesome icon to display
- `iconColor`: Color of the icon (default: "primary")
- `showCloseButton`: Whether to show close button (default: false)
- `onClose`: Function called when close button is clicked
- `className`: Additional CSS classes

**Usage:**

```tsx
import { NavigationHeader } from "./components";
import { faMap } from "@fortawesome/pro-solid-svg-icons";

<NavigationHeader
  title="Navigation Panel"
  icon={faMap}
  showCloseButton={true}
  onClose={() => setOpen(false)}
/>;
```

### 3. NavigationSection

Organizes navigation content into sections with titles and icons.

**Props:**

- `title`: Section title
- `icon`: FontAwesome icon for the section
- `iconColor`: Color of the icon (default: "primary")
- `children`: Content to render in the section
- `className`: Additional CSS classes
- `showTitle`: Whether to show the section title (default: true)

**Usage:**

```tsx
import { NavigationSection } from "./components";
import { faStar } from "@fortawesome/pro-solid-svg-icons";

<NavigationSection title="Favorites" icon={faStar}>
  {/* Navigation items */}
</NavigationSection>;
```

### 4. NavigationItem

Individual navigation item with consistent styling and hover effects.

**Props:**

- `icon`: FontAwesome icon for the item
- `iconColor`: Color of the icon (default: "primary")
- `iconSize`: Size of the icon (default: 20)
- `children`: Item text/content
- `href`: Link URL (if provided, renders as Link)
- `onClick`: Click handler (if no href provided)
- `className`: Additional CSS classes
- `disabled`: Whether the item is disabled
- `loading`: Whether the item is in loading state
- `rightContent`: Content to display on the right side

**Usage:**

```tsx
import { NavigationItem } from "./components";
import { faHome } from "@fortawesome/pro-solid-svg-icons";

// As a link
<NavigationItem icon={faHome} href="/dashboard">
  Dashboard
</NavigationItem>

// As a button
<NavigationItem icon={faHome} onClick={() => navigate()}>
  Dashboard
</NavigationItem>

// With right content
<NavigationItem
  icon={faHome}
  href="/dashboard"
  rightContent={<Badge count={5} />}
>
  Dashboard
</NavigationItem>
```

### 5. NavigationList

Container for organizing navigation items in a list format.

**Props:**

- `children`: Navigation items to render
- `className`: Additional CSS classes
- `spacing`: Spacing between items ("tight", "normal", "loose")

**Usage:**

```tsx
import { NavigationList } from "./components";

<NavigationList spacing="tight">
  <li>
    <NavigationItem icon={faHome}>Home</NavigationItem>
  </li>
  <li>
    <NavigationItem icon={faUser}>Profile</NavigationItem>
  </li>
</NavigationList>;
```

### 6. MeetupNavigationItem

Specialized component for meetup items with status indicators and actions.

**Props:**

- `icon`: FontAwesome icon for the meetup type
- `title`: Meetup title
- `isPaused`: Whether the meetup is paused
- `isActive`: Whether this is the currently active meetup
- `loading`: Whether the item is in loading state
- `onJoin`: Function called when joining the meetup
- `onLeave`: Function called when leaving the meetup
- `className`: Additional CSS classes

**Usage:**

```tsx
import { MeetupNavigationItem } from "./components";
import { faVideo } from "@fortawesome/pro-solid-svg-icons";

<MeetupNavigationItem
  icon={faVideo}
  title="Team Meeting"
  isPaused={false}
  isActive={true}
  loading={false}
  onJoin={() => joinMeetup(id)}
  onLeave={() => leaveMeetup(id)}
/>;
```

## Creating Custom Navigation Components

You can easily create custom navigation components by combining these base components:

```tsx
import {
  NavigationContainer,
  NavigationHeader,
  NavigationSection,
  NavigationItem,
  NavigationList,
} from "./components";

const CustomNavigation = () => {
  return (
    <NavigationContainer>
      <NavigationHeader title="Custom Nav" icon={faCog} />

      <NavigationSection title="Section 1" icon={faFolder}>
        <NavigationList>
          <li>
            <NavigationItem icon={faFile}>Item 1</NavigationItem>
          </li>
          <li>
            <NavigationItem icon={faFile}>Item 2</NavigationItem>
          </li>
        </NavigationList>
      </NavigationSection>

      <NavigationSection title="Section 2" icon={faStar}>
        <NavigationList spacing="tight">
          <li>
            <NavigationItem icon={faHeart}>Favorite 1</NavigationItem>
          </li>
          <li>
            <NavigationItem icon={faHeart}>Favorite 2</NavigationItem>
          </li>
        </NavigationList>
      </NavigationSection>
    </NavigationContainer>
  );
};
```

## Styling

All components use CSS modules with consistent design tokens:

- CSS custom properties for colors and spacing
- Smooth transitions and hover effects
- Responsive design considerations
- Consistent border radius and shadows

## Benefits

1. **Consistency**: All navigation components share the same design language
2. **Reusability**: Components can be used across different parts of the application
3. **Maintainability**: Centralized styling and component logic
4. **Professional Look**: Modern design with smooth animations and hover effects
5. **Accessibility**: Proper semantic HTML and keyboard navigation support
6. **Responsive**: Mobile-friendly design with appropriate breakpoints
