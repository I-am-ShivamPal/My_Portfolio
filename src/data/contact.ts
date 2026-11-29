export interface ContactInfo {
  email: string;
  emailIsPlaceholder: boolean;
  githubUrl: string;
  githubLabel: string;
  linkedinUrl: string;
  linkedinLabel: string;
  /* Set location only when confirmed in your resume */
  location: string | null;
  statusLabel: string;
}

export const CONTACT_INFO: ContactInfo = {
  email: "spal43063@gmail.com",
  emailIsPlaceholder: false,
  githubUrl: "https://github.com/I-am-ShivamPal",
  githubLabel: "github.com/I-am-ShivamPal",
  linkedinUrl: "https://linkedin.com/in/i-am-shivampal",
  linkedinLabel: "linkedin.com/in/i-am-shivampal",
  location: null,
  statusLabel: "Direct Channels · Mailto Configured",
};
