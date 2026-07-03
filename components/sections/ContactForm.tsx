"use client";

import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useTranslations } from "next-intl";
import { motion } from "motion/react";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { Button } from "@/components/ui/Button";

const fieldClass =
  "w-full rounded-lg border border-border bg-ink px-4 py-3 text-sm text-cream placeholder:text-muted/70 outline-none transition-colors duration-200 focus:border-gold";
const labelClass = "mb-2 block text-xs font-semibold uppercase tracking-wide text-cream/80";
const errorClass = "mt-1.5 text-xs text-red-400";

export function ContactForm() {
  const t = useTranslations("contact.form");
  const tv = useTranslations("contact.validation");
  const tw = useTranslations("contact.whatsapp");
  const [sent, setSent] = useState(false);

  const vehicleOptions = t.raw("vehicleOptions") as Record<string, string>;

  const schema = useMemo(
    () =>
      z.object({
        name: z.string().min(2, tv("nameMin")),
        phone: z.string().min(8, tv("phoneInvalid")),
        vehicle: z.string().min(1, tv("vehicleRequired")),
        date: z.string().min(1, tv("dateRequired")),
        time: z.string().min(1, tv("timeRequired")),
        pickup: z.string().min(1, tv("pickupRequired")),
        message: z.string().max(500, tv("messageMax")).optional(),
      }),
    [tv]
  );

  type FormValues = z.infer<typeof schema>;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  function onSubmit(values: FormValues) {
    const vehicleLabel = vehicleOptions[values.vehicle] ?? values.vehicle;
    const message = [
      tw("formIntro"),
      "",
      `${t("nameLabel")}: ${values.name}`,
      `${t("phoneLabel")}: ${values.phone}`,
      `${t("vehicleLabel")}: ${vehicleLabel}`,
      `${t("dateLabel")}: ${values.date}`,
      `${t("timeLabel")}: ${values.time}`,
      `${t("pickupLabel")}: ${values.pickup}`,
      `${t("messageLabel")}: ${values.message?.trim() ? values.message : tw("notProvided")}`,
    ].join("\n");

    window.open(buildWhatsAppLink(message), "_blank", "noopener,noreferrer");
    setSent(true);
    reset();
  }

  if (sent) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl border border-gold/40 bg-ink-2 p-10 text-center"
      >
        <h3 className="font-serif text-2xl text-gold">{t("successTitle")}</h3>
        <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
          {t("successMessage")}
        </p>
        <Button
          type="button"
          variant="outline"
          className="mt-6"
          onClick={() => setSent(false)}
        >
          {t("successCta")}
        </Button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-6">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="name">
            {t("nameLabel")}
          </label>
          <input
            id="name"
            className={fieldClass}
            placeholder={t("namePlaceholder")}
            {...register("name")}
          />
          {errors.name ? <p className={errorClass}>{errors.name.message}</p> : null}
        </div>
        <div>
          <label className={labelClass} htmlFor="phone">
            {t("phoneLabel")}
          </label>
          <input
            id="phone"
            type="tel"
            className={fieldClass}
            placeholder={t("phonePlaceholder")}
            {...register("phone")}
          />
          {errors.phone ? <p className={errorClass}>{errors.phone.message}</p> : null}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="vehicle">
            {t("vehicleLabel")}
          </label>
          <select id="vehicle" className={fieldClass} defaultValue="" {...register("vehicle")}>
            <option value="" disabled>
              {t("vehiclePlaceholder")}
            </option>
            {Object.entries(vehicleOptions).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
          {errors.vehicle ? <p className={errorClass}>{errors.vehicle.message}</p> : null}
        </div>
        <div>
          <label className={labelClass} htmlFor="pickup">
            {t("pickupLabel")}
          </label>
          <input
            id="pickup"
            className={fieldClass}
            placeholder={t("pickupPlaceholder")}
            {...register("pickup")}
          />
          {errors.pickup ? <p className={errorClass}>{errors.pickup.message}</p> : null}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="date">
            {t("dateLabel")}
          </label>
          <input id="date" type="date" className={fieldClass} {...register("date")} />
          {errors.date ? <p className={errorClass}>{errors.date.message}</p> : null}
        </div>
        <div>
          <label className={labelClass} htmlFor="time">
            {t("timeLabel")}
          </label>
          <input id="time" type="time" className={fieldClass} {...register("time")} />
          {errors.time ? <p className={errorClass}>{errors.time.message}</p> : null}
        </div>
      </div>

      <div>
        <label className={labelClass} htmlFor="message">
          {t("messageLabel")}
        </label>
        <textarea
          id="message"
          rows={4}
          className={fieldClass}
          placeholder={t("messagePlaceholder")}
          {...register("message")}
        />
        {errors.message ? <p className={errorClass}>{errors.message.message}</p> : null}
      </div>

      <Button type="submit" variant="primary" className="self-start">
        {t("submit")}
      </Button>
    </form>
  );
}
