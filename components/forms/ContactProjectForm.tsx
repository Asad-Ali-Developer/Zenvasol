"use client";

import * as React from "react";
import { useSearchParams } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  CheckCircle2,
  Cpu,
  Globe,
  Layers,
  Loader2,
  Send,
  Smartphone,
} from "lucide-react";
import { toast } from "sonner";
import {
  BUDGET_BAND_OPTIONS,
  contactFormSchema,
  SERVICE_TYPE_OPTIONS,
  TIMELINE_OPTIONS,
  type ContactFormValues,
} from "@/lib/validations/contact";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const VALID_SERVICES = new Set(["web", "mobile", "erp", "full-suite"]);

export function ContactProjectForm() {
  const searchParams = useSearchParams();
  const initialServiceParam = searchParams.get("service");
  const defaultService = (
    initialServiceParam && VALID_SERVICES.has(initialServiceParam)
      ? initialServiceParam
      : "web"
  ) as ContactFormValues["serviceType"];

  const [submittedReference, setSubmittedReference] = React.useState<
    string | null
  >(null);

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      serviceType: defaultService,
      budgetBand: "30k-60k",
      timeline: "1-3-months",
      brief: "",
      website: "",
    },
  });

  React.useEffect(() => {
    if (initialServiceParam && VALID_SERVICES.has(initialServiceParam)) {
      form.setValue(
        "serviceType",
        initialServiceParam as ContactFormValues["serviceType"]
      );
    }
  }, [initialServiceParam, form]);

  const briefValue =
    useWatch({ control: form.control, name: "brief" }) ?? "";
  const isSubmitting = form.formState.isSubmitting;

  const onSubmit = async (values: ContactFormValues) => {
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        referenceId?: string;
        error?: string;
      };

      if (!response.ok || !data.ok) {
        toast.error("Unable to send inquiry", {
          description:
            data.error ||
            "Please review your fields and try again, or email hello@zenvasol.com directly.",
        });
        return;
      }

      const refId = data.referenceId || "ZNV-REQ";
      setSubmittedReference(refId);
      toast.success("Project brief received", {
        description: `Reference ${refId} logged. A senior architect will respond within 24 hours.`,
      });
      form.reset({
        name: "",
        email: "",
        company: "",
        serviceType: values.serviceType,
        budgetBand: values.budgetBand,
        timeline: values.timeline,
        brief: "",
        website: "",
      });
    } catch {
      toast.error("Network error", {
        description:
          "Could not reach the Zenvasol intake endpoint. Please try again shortly.",
      });
    }
  };

  if (submittedReference) {
    return (
      <div className="rounded-2xl border border-accent/35 bg-card p-8 sm:p-10 text-center space-y-5">
        <span className="icon-frame mx-auto h-12 w-12 border-accent/40 bg-accent-tint text-accent">
          <CheckCircle2 className="h-6 w-6" strokeWidth={1.5} />
        </span>

        <p className="telemetry-label text-accent">
          Transmission Confirmed · Ref {submittedReference}
        </p>

        <h2 className="font-display text-2xl sm:text-3xl font-semibold text-foreground">
          Your project scope is in our engineering queue.
        </h2>

        <p className="mx-auto max-w-md text-sm leading-relaxed text-muted-foreground">
          A senior architect at Zenvasol is reviewing your brief and will reply
          within one business day with initial architecture notes and a proposed
          call slot.
        </p>

        <div className="pt-2">
          <Button
            type="button"
            variant="outline"
            onClick={() => setSubmittedReference(null)}
          >
            Submit Another Brief
          </Button>
        </div>
      </div>
    );
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        noValidate
        className="space-y-7"
      >
        {/* Honeypot anti-spam trap (hidden from real users) */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="website-hp">Website</label>
          <input
            id="website-hp"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            {...form.register("website")}
          />
        </div>

        {/* 01 — Solution Type Cards */}
        <FormField
          control={form.control}
          name="serviceType"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="telemetry-label text-accent block">
                01 · Select Solution Track
              </FormLabel>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 pt-1">
                {SERVICE_TYPE_OPTIONS.map((option) => {
                  const selected = field.value === option.value;
                  const Icon =
                    option.value === "web"
                      ? Globe
                      : option.value === "mobile"
                        ? Smartphone
                        : option.value === "erp"
                          ? Layers
                          : Cpu;

                  return (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => field.onChange(option.value)}
                      className={cn(
                        "flex items-start gap-3.5 rounded-xl border p-4 text-left transition-all cursor-pointer",
                        selected
                          ? "border-accent bg-accent-tint/70 shadow-xs"
                          : "border-border bg-card/70 hover:border-accent/40"
                      )}
                    >
                      <span
                        className={cn(
                          "icon-frame h-9 w-9 shrink-0",
                          selected
                            ? "border-accent/40 text-accent"
                            : "text-muted-foreground"
                        )}
                      >
                        <Icon className="h-4.5 w-4.5" strokeWidth={1.5} />
                      </span>
                      <span className="space-y-0.5">
                        <span className="block font-display text-sm font-semibold text-foreground">
                          {option.label}
                        </span>
                        <span className="block text-xs text-muted-foreground">
                          {option.caption}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* 02 — Contact Identity */}
        <div className="space-y-4">
          <p className="telemetry-label text-accent">
            02 · Stakeholder Details
          </p>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Full Name</FormLabel>
                  <FormControl>
                    <Input placeholder="Elena Vance" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Work Email</FormLabel>
                  <FormControl>
                    <Input
                      type="email"
                      placeholder="elena@company.com"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={form.control}
            name="company"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Company / Organization</FormLabel>
                <FormControl>
                  <Input placeholder="AetherFlow Distribution Group" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        {/* 03 — Commercial & Timeline Parameters */}
        <div className="space-y-4">
          <p className="telemetry-label text-accent">
            03 · Scope Parameters
          </p>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FormField
              control={form.control}
              name="budgetBand"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Estimated Budget Range</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    value={field.value}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select budget band" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {BUDGET_BAND_OPTIONS.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="timeline"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Target Timeline</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    value={field.value}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select target window" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {TIMELINE_OPTIONS.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        </div>

        {/* 04 — Project Brief */}
        <FormField
          control={form.control}
          name="brief"
          render={({ field }) => (
            <FormItem>
              <div className="flex items-center justify-between">
                <FormLabel className="telemetry-label text-accent">
                  04 · Project Brief & Bottlenecks
                </FormLabel>
                <span className="font-mono text-[11px] text-muted-foreground">
                  {briefValue.length} / 2500
                </span>
              </div>
              <FormControl>
                <Textarea
                  rows={5}
                  placeholder="Describe what you're building or modernizing, existing tools/integrations (e.g., NetSuite, Stripe, scanners), and what success looks like..."
                  {...field}
                />
              </FormControl>
              <FormDescription>
                Confidential by default. Mutual NDA available prior to technical
                discovery.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between pt-2">
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
            DIRECT TO PRINCIPAL ARCHITECTS • &lt; 24H SLA
          </p>

          <Button
            type="submit"
            variant="accent"
            size="xl"
            disabled={isSubmitting}
            className="font-semibold min-w-[220px]"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" strokeWidth={1.75} />
                Transmitting Scope...
              </>
            ) : (
              <>
                Transmit Project Scope
                <Send className="h-4 w-4" strokeWidth={1.75} />
              </>
            )}
          </Button>
        </div>
      </form>
    </Form>
  );
}

