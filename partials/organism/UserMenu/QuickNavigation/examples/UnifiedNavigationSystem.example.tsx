import React, { useState } from "react";
import {
  faLocationDot,
  faAddressBook,
  faBell,
  faHome,
  faUser,
  faCog,
} from "@fortawesome/pro-solid-svg-icons";
import IconButton from "@atomic/ui/button/icon/IconButton.component";
import Tippy from "@tippyjs/react";
import {
  NavigationContainer,
  NavigationHeader,
  NavigationSection,
  NavigationItem,
  NavigationList,
  MeetupNavigationItem,
  ContactNavigationItem,
  NotificationNavigationItem,
} from "../components";

const UnifiedNavigationSystem: React.FC = () => {
  const [activeNav, setActiveNav] = useState<string | null>(null);

  // Mock data for demonstration
  const mockMeetups = [
    { id: "1", title: "Team Standup", type: "video", isPaused: false },
    { id: "2", title: "Project Review", type: "audio", isPaused: true },
  ];

  const mockContacts = [
    { id: "1", name: "John Doe", status: "online", isInMeet: true },
    { id: "2", name: "Jane Smith", status: "offline", isInMeet: false },
  ];

  const mockNotifications = [
    {
      id: "1",
      title: "Meeting Reminder",
      message: "Team standup in 15 minutes",
      time: new Date(Date.now() - 1000 * 60 * 30), // 30 minutes ago
      isUnread: true,
    },
    {
      id: "2",
      title: "New Message",
      message: "You have a new direct message",
      time: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
      isUnread: false,
    },
  ];

  const renderNavigationContent = (type: string) => {
    switch (type) {
      case "quick-nav":
        return (
          <NavigationContainer>
            <NavigationHeader title="Quick Navigation" icon={faLocationDot} />

            <NavigationSection title="Quick Access" icon={faHome}>
              <NavigationList spacing="tight">
                <li>
                  <NavigationItem icon={faHome} href="/dashboard">
                    Dashboard
                  </NavigationItem>
                </li>
                <li>
                  <NavigationItem icon={faUser} href="/profile">
                    Profile
                  </NavigationItem>
                </li>
              </NavigationList>
            </NavigationSection>

            <NavigationSection title="Recent" icon={faLocationDot}>
              <NavigationList>
                <li>
                  <NavigationItem icon={faHome} href="/spaces/space1">
                    Workspace Alpha
                  </NavigationItem>
                </li>
                <li>
                  <NavigationItem icon={faUser} href="/rooms/room1">
                    Meeting Room
                  </NavigationItem>
                </li>
              </NavigationList>
            </NavigationSection>
          </NavigationContainer>
        );

      case "quick-contract":
        return (
          <NavigationContainer>
            <NavigationHeader title="Quick Contact" icon={faAddressBook} />

            <NavigationSection title="Recent" icon={faUser}>
              <NavigationList>
                {mockContacts.map((contact) => (
                  <li key={contact.id}>
                    <ContactNavigationItem
                      avatarSrc={`/api/avatars/${contact.id}`}
                      status={contact.status as "online" | "offline"}
                      name={contact.name}
                      isInMeet={contact.isInMeet}
                      meetIcon={faUser}
                      onClick={() => console.log("Contact clicked:", contact)}
                    />
                  </li>
                ))}
              </NavigationList>
            </NavigationSection>

            <NavigationSection title="Favorites" icon={faUser}>
              <NavigationList>
                {mockContacts.slice(0, 1).map((contact) => (
                  <li key={contact.id}>
                    <ContactNavigationItem
                      avatarSrc={`/api/avatars/${contact.id}`}
                      status={contact.status as "online" | "offline"}
                      name={contact.name}
                      isInMeet={contact.isInMeet}
                      meetIcon={faUser}
                      onClick={() => console.log("Contact clicked:", contact)}
                    />
                  </li>
                ))}
              </NavigationList>
            </NavigationSection>
          </NavigationContainer>
        );

      case "notification-menu":
        return (
          <NavigationContainer minWidth="20rem" maxHeight="70vh">
            <NavigationHeader title="Notifications (2 New)" icon={faBell} />

            <NavigationSection title="Today" icon={faBell}>
              <NavigationList>
                {mockNotifications.map((notification) => (
                  <li key={notification.id}>
                    <NotificationNavigationItem
                      icon={faBell}
                      title={notification.title}
                      message={notification.message}
                      time={notification.time}
                      isUnread={notification.isUnread}
                      onClick={() =>
                        console.log("Notification clicked:", notification)
                      }
                    />
                  </li>
                ))}
              </NavigationList>
            </NavigationSection>
          </NavigationContainer>
        );

      default:
        return null;
    }
  };

  return (
    <div className="flex gap-4 p-6 bg-gray-100">
      <div className="text-center">
        <h3 className="text-lg font-semibold mb-2">Quick Navigation</h3>
        <Tippy
          content={renderNavigationContent("quick-nav")}
          trigger="click"
          interactive
          onHide={() => setActiveNav(null)}
        >
          <IconButton
            icon={faLocationDot}
            variant="outline"
            active={activeNav === "quick-nav"}
            onClick={() =>
              setActiveNav(activeNav === "quick-nav" ? null : "quick-nav")
            }
          />
        </Tippy>
      </div>

      <div className="text-center">
        <h3 className="text-lg font-semibold mb-2">Quick Contact</h3>
        <Tippy
          content={renderNavigationContent("quick-contract")}
          trigger="click"
          interactive
          onHide={() => setActiveNav(null)}
        >
          <IconButton
            icon={faAddressBook}
            variant="outline"
            active={activeNav === "quick-contract"}
            onClick={() =>
              setActiveNav(
                activeNav === "quick-contract" ? null : "quick-contract",
              )
            }
          />
        </Tippy>
      </div>

      <div className="text-center">
        <h3 className="text-lg font-semibold mb-2">Notifications</h3>
        <Tippy
          content={renderNavigationContent("notification-menu")}
          trigger="click"
          interactive
          onHide={() => setActiveNav(null)}
        >
          <IconButton
            icon={faBell}
            variant="outline"
            active={activeNav === "notification-menu"}
            onClick={() =>
              setActiveNav(
                activeNav === "notification-menu" ? null : "notification-menu",
              )
            }
          />
        </Tippy>
      </div>
    </div>
  );
};

export default UnifiedNavigationSystem;
