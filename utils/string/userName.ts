const getUserName = (user: any): string => {
  if (user?.firstName && user?.lastName) {
    return `${user?.firstName} ${user?.lastName}`;
  } else if (user?.firstName) {
    return `${user?.firstName}`;
  } else if (user?.lastName) {
    return `${user?.lastName}`;
  } else if (user?.displayName) {
    return `${user?.displayName}`;
  } else if (user?.email) {
    return user?.email;
  } else {
    return "Anonymous";
  }
};

export default getUserName;
