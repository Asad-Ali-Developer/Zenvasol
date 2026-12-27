import { z } from "zod";

export const SERVICE_TYPE_OPTIONS = [
  {
    value: "web",
    label: "Web Platform",
    caption: "SaaS, portals & high-speed web apps",
  },
  {
    value: "mobile",
    label: "Mobile App",
    caption: "iOS, Android & offline-first field apps",
  },
  {
    value: "erp",
    label: "Custom ERP",
    caption: "Inventory, finance, ops & workflow engines",
  },
  {
    value: "full-suite",
    label: "Full Suite",
    caption: "Unified Web + Mobile + ERP ecosystem",
  },
] as const;

export const BUDGET_BAND_OPTIONS = [
  { value: "15k-30k", label: "$15k – $30k" },
  { value: "30k-60k", label: "$30k – $60k" },
  { value: "60k-120k", label: "$60k – $120k" },
  { value: "120k-plus", label: "$120k+" },
  { value: "retainer", label: "Dedicated Retainer" },
] as const;

export const TIMELINE_OPTIONS = [
  { value: "asap", label: "Immediate (2–4 weeks)" },
  { value: "1-3-months", label: "1 – 3 months" },
  { value: "3-6-months", label: "3 – 6 months" },
  { value: "6-plus-months", label: "6+ months / Phased Roadmap" },
] as const;

export const contactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, { message: "Please enter your full name (at least 2 characters)." })
    .max(80, { message: "Name must be 80 characters or fewer." }),
  email: z
    .string()
    .trim()
    .email({ message: "Please enter a valid work email address." })
    .max(120, { message: "Email must be 120 characters or fewer." }),
  company: z
    .string()
    .trim()
    .min(2, { message: "Please enter your company or organization name." })
    .max(100, { message: "Company name must be 100 characters or fewer." }),
  serviceType: z.enum(["web", "mobile", "erp", "full-suite"], {
    message: "Please select the primary solution type.",
  }),
  budgetBand: z.enum(
    ["15k-30k", "30k-60k", "60k-120k", "120k-plus", "retainer"],
    {
      message: "Please choose an estimated budget range.",
    }
  ),
  timeline: z.enum(["asap", "1-3-months", "3-6-months", "6-plus-months"], {
    message: "Please select a target launch window.",
  }),
  brief: z
    .string()
    .trim()
    .min(20, {
      message:
        "Share at least 20 characters about your goals, current bottlenecks, or scope.",
    })
    .max(2500, { message: "Project brief must be 2,500 characters or fewer." }),
  // Anti-spam honeypot field — must stay empty for legitimate submissions
  website: z.string().max(0).optional().or(z.literal("")),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;

