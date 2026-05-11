"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { CalendarDays, Coins, MapPin, PlaneTakeoff, Sparkles, Users } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { type SubmitHandler, useForm, useWatch } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { generateMockTrip } from "@/data/mock-trip";
import { saveGuestTrip } from "@/lib/mock/guest-trip-storage";
import { cn } from "@/lib/utils";
import type { GroupType, TravelStyle, TripGenerationInput } from "@/types/trip";

const travelStyles = [
  "Relaxed",
  "Adventure",
  "Culture",
  "Food",
  "Nightlife",
  "Luxury",
  "Budget",
  "Family-friendly",
  "Nature",
] as const satisfies readonly TravelStyle[];

const groupTypes: GroupType[] = ["solo", "couple", "friends", "family"];

const formSchema = z
  .object({
    destination: z.string().trim().min(2, "Please select at least one destination."),
    startDate: z.string().optional(),
    endDate: z.string().optional(),
    durationDays: z.coerce.number().int().min(1, "Add a trip duration."),
    adults: z.coerce.number().int().min(1, "Add at least one adult traveler."),
    children: z.coerce.number().int().min(0).default(0),
    groupType: z.enum(["solo", "couple", "friends", "family"]),
    budgetType: z.enum(["daily", "total"]),
    budgetAmount: z.coerce.number().min(1, "Add your budget so we can plan realistically."),
    currency: z.enum(["EUR", "USD", "GBP"]),
    styles: z.array(z.enum(travelStyles)).default([]),
  })
  .superRefine((value, context) => {
    if ((value.startDate && !value.endDate) || (!value.startDate && value.endDate)) {
      context.addIssue({
        code: "custom",
        message: "Please choose both travel dates or use duration only.",
        path: ["endDate"],
      });
    }

    if (value.startDate && value.endDate) {
      const start = new Date(`${value.startDate}T00:00:00`);
      const end = new Date(`${value.endDate}T00:00:00`);

      if (end < start) {
        context.addIssue({
          code: "custom",
          message: "End date must be after the start date.",
          path: ["endDate"],
        });
      }
    }
  });

type TripSearchFormInput = z.input<typeof formSchema>;
type TripSearchFormOutput = z.output<typeof formSchema>;

const defaultValues: TripSearchFormInput = {
  destination: "",
  startDate: "",
  endDate: "",
  durationDays: 5,
  adults: 2,
  children: 0,
  groupType: "couple",
  budgetType: "total",
  budgetAmount: 1600,
  currency: "EUR",
  styles: ["Culture", "Food"],
};

function dateDiffInDays(startDate: string, endDate: string) {
  const start = new Date(`${startDate}T00:00:00`);
  const end = new Date(`${endDate}T00:00:00`);
  const diff = end.getTime() - start.getTime();

  return Math.max(1, Math.round(diff / 86_400_000) + 1);
}

function splitDestinations(destination: string) {
  return destination
    .split(/,|->|>/)
    .map((item) => item.trim())
    .filter(Boolean);
}

export function TripSearchForm() {
  const router = useRouter();
  const {
    control,
    formState: { errors, isSubmitting },
    handleSubmit,
    register,
    setValue,
  } = useForm<TripSearchFormInput, unknown, TripSearchFormOutput>({
    resolver: zodResolver(formSchema),
    defaultValues,
    mode: "onBlur",
  });

  const startDate = useWatch({ control, name: "startDate" });
  const endDate = useWatch({ control, name: "endDate" });
  const selectedStyles = useWatch({ control, name: "styles" }) ?? [];

  useEffect(() => {
    if (startDate && endDate && new Date(endDate) >= new Date(startDate)) {
      setValue("durationDays", dateDiffInDays(startDate, endDate), {
        shouldDirty: true,
        shouldValidate: true,
      });
    }
  }, [endDate, setValue, startDate]);

  function toggleStyle(style: TravelStyle) {
    const nextStyles = selectedStyles.includes(style)
      ? selectedStyles.filter((item) => item !== style)
      : [...selectedStyles, style];

    setValue("styles", nextStyles, { shouldDirty: true, shouldValidate: true });
  }

  const onSubmit: SubmitHandler<TripSearchFormOutput> = (values) => {
    const input: TripGenerationInput = {
      destinations: splitDestinations(values.destination),
      startDate: values.startDate || undefined,
      endDate: values.endDate || undefined,
      durationDays:
        values.startDate && values.endDate
          ? dateDiffInDays(values.startDate, values.endDate)
          : values.durationDays,
      travelers: {
        adults: values.adults,
        children: values.children,
        groupType: values.groupType,
      },
      budget: {
        type: values.budgetType,
        amount: values.budgetAmount,
        currency: values.currency,
      },
      styles: values.styles,
    };
    const trip = generateMockTrip(input);

    saveGuestTrip(trip, input);
    router.push("/loading");
  };

  const inputClass =
    "h-12 rounded-2xl border-white/70 bg-white/85 px-4 text-base shadow-sm focus-visible:bg-white";

  return (
    <motion.form
      animate={{ opacity: 1, y: 0 }}
      className="glass-panel grid gap-5 rounded-[2rem] p-5 sm:p-6"
      initial={{ opacity: 0, y: 18 }}
      onSubmit={handleSubmit(onSubmit)}
      transition={{ duration: 0.45, ease: "easeOut" }}
    >
      <div className="grid gap-2">
        <Label htmlFor="destination">
          <MapPin className="size-4 text-primary" aria-hidden="true" />
          Destination
        </Label>
        <Input
          {...register("destination")}
          aria-invalid={Boolean(errors.destination)}
          className={inputClass}
          id="destination"
          placeholder="Where do you want to go? Try Barcelona, Madrid, Seville"
        />
        {errors.destination ? (
          <p className="text-sm font-medium text-destructive">{errors.destination.message}</p>
        ) : null}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="startDate">
            <CalendarDays className="size-4 text-primary" aria-hidden="true" />
            Start date
          </Label>
          <Input
            {...register("startDate")}
            className={inputClass}
            id="startDate"
            type="date"
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="endDate">End date</Label>
          <Input
            {...register("endDate")}
            aria-invalid={Boolean(errors.endDate)}
            className={inputClass}
            id="endDate"
            type="date"
          />
          {errors.endDate ? (
            <p className="text-sm font-medium text-destructive">{errors.endDate.message}</p>
          ) : null}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-[1fr_0.8fr]">
        <div className="grid gap-2">
          <Label htmlFor="durationDays">Trip duration</Label>
          <Input
            {...register("durationDays")}
            aria-invalid={Boolean(errors.durationDays)}
            className={inputClass}
            id="durationDays"
            min={1}
            type="number"
          />
          <p className="text-xs text-muted-foreground">
            Auto-calculates from dates, or stays editable when dates are open.
          </p>
          {errors.durationDays ? (
            <p className="text-sm font-medium text-destructive">{errors.durationDays.message}</p>
          ) : null}
        </div>

        <div className="grid gap-2">
          <Label htmlFor="groupType">
            <Users className="size-4 text-primary" aria-hidden="true" />
            Group type
          </Label>
          <select
            {...register("groupType")}
            className={cn(inputClass, "appearance-none")}
            id="groupType"
          >
            {groupTypes.map((type) => (
              <option key={type} value={type}>
                {type[0].toUpperCase()}
                {type.slice(1)}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="adults">Adults</Label>
          <Input
            {...register("adults")}
            aria-invalid={Boolean(errors.adults)}
            className={inputClass}
            id="adults"
            min={1}
            type="number"
          />
          {errors.adults ? (
            <p className="text-sm font-medium text-destructive">{errors.adults.message}</p>
          ) : null}
        </div>
        <div className="grid gap-2">
          <Label htmlFor="children">Children</Label>
          <Input
            {...register("children")}
            className={inputClass}
            id="children"
            min={0}
            type="number"
          />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-[0.9fr_1fr_0.7fr]">
        <div className="grid gap-2">
          <Label htmlFor="budgetType">
            <Coins className="size-4 text-primary" aria-hidden="true" />
            Budget type
          </Label>
          <select
            {...register("budgetType")}
            className={cn(inputClass, "appearance-none")}
            id="budgetType"
          >
            <option value="total">Total trip budget</option>
            <option value="daily">Daily budget</option>
          </select>
        </div>
        <div className="grid gap-2">
          <Label htmlFor="budgetAmount">Budget amount</Label>
          <Input
            {...register("budgetAmount")}
            aria-invalid={Boolean(errors.budgetAmount)}
            className={inputClass}
            id="budgetAmount"
            min={1}
            type="number"
          />
          {errors.budgetAmount ? (
            <p className="text-sm font-medium text-destructive">
              {errors.budgetAmount.message}
            </p>
          ) : null}
        </div>
        <div className="grid gap-2">
          <Label htmlFor="currency">Currency</Label>
          <select
            {...register("currency")}
            className={cn(inputClass, "appearance-none")}
            id="currency"
          >
            <option value="EUR">EUR</option>
            <option value="USD">USD</option>
            <option value="GBP">GBP</option>
          </select>
        </div>
      </div>

      <div className="grid gap-3">
        <Label>Travel style</Label>
        <div className="flex flex-wrap gap-2">
          {travelStyles.map((style) => {
            const isSelected = selectedStyles.includes(style);

            return (
              <button
                className={cn(
                  "rounded-full border px-4 py-2 text-sm font-semibold transition",
                  isSelected
                    ? "border-primary bg-primary text-primary-foreground shadow-lg shadow-primary/20"
                    : "border-white/80 bg-white/75 text-navy hover:border-primary/40 hover:bg-white",
                )}
                key={style}
                onClick={() => toggleStyle(style)}
                type="button"
              >
                {style}
              </button>
            );
          })}
        </div>
      </div>

      <Button
        className="mt-2 h-13 rounded-full bg-gradient-to-r from-primary to-sky px-6 text-base shadow-xl shadow-primary/25"
        disabled={isSubmitting}
        type="submit"
      >
        <PlaneTakeoff className="mr-2 size-5" aria-hidden="true" />
        Generate My Trip
        <Sparkles className="ml-2 size-4" aria-hidden="true" />
      </Button>
    </motion.form>
  );
}
