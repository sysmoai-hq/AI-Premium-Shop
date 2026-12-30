export const AIPS_WHATSAPP_NUMBER = "8801865385348";

/** For a buyer who has not picked a plan yet: one line in Bangla and two blanks to fill in. */
export const AIPS_QUALIFIED_HELP_MESSAGE = [
  "হ্যালো AI Premium Shop, আমার একটা AI subscription বেছে নিতে সাহায্য লাগবে।",
  "কী কাজে লাগবে:",
  "বাজেট:",
].join("\n");

export const AIPS_QUALIFIED_HELP_HREF = `https://wa.me/${AIPS_WHATSAPP_NUMBER}?text=${encodeURIComponent(AIPS_QUALIFIED_HELP_MESSAGE)}`;
