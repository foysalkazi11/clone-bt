const fields = {
  fields: {
    displayName: {
      read(name: string, { readField }: any) {
        if (name) return name;

        const firstName = readField("firstName");
        if (firstName) return firstName;

        const lastName = readField("lastName");
        if (lastName) return lastName;

        return "UNKNOWN";
      },
    },
    image: {
      read(image: string) {
        if (!image) return "https://upload.wikimedia.org/wikipedia/commons/8/89/Portrait_Placeholder.png";
        return image;
      },
    },
  },
};

const USER_POLICIES = {
  Member: fields,
  MemberProfileForRecipe: fields,
};

export default USER_POLICIES;
