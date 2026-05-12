"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import { useLocale, useTranslations } from "next-intl";

import { backendUrl, unwrapApiResult, type ApiResult } from "@/lib/backend-api";
import { depositAmount, type Locale } from "@/lib/constants";
import { formatCurrencyAmountForLocale, formatCurrencyForLocale, getExchangeRateNote } from "@/lib/currency";
import type { AvailabilityResponse, DepositQuote } from "@/lib/types";

const occasionOptions = [
  {
    value: "hosted-dinner",
    labels: {
      ko: "대접 식사",
      en: "Hosted dinner",
      ja: "おもてなしディナー",
      "zh-cn": "请客聚餐",
      "zh-tw": "請客聚餐",
    },
  },
  {
    value: "proposal",
    labels: {
      ko: "프로포즈",
      en: "Proposal",
      ja: "プロポーズ",
      "zh-cn": "求婚",
      "zh-tw": "求婚",
    },
  },
  {
    value: "offline-meetup",
    labels: {
      ko: "오프라인 모임",
      en: "Offline meetup",
      ja: "オフライン交流会",
      "zh-cn": "线下聚会",
      "zh-tw": "線下聚會",
    },
  },
  {
    value: "team-dinner",
    labels: {
      ko: "팀 회식",
      en: "Team dinner",
      ja: "チーム会食",
      "zh-cn": "团队聚餐",
      "zh-tw": "團隊聚餐",
    },
  },
  {
    value: "birthday",
    labels: {
      ko: "생일",
      en: "Birthday",
      ja: "誕生日",
      "zh-cn": "生日",
      "zh-tw": "生日",
    },
  },
] satisfies Array<{ value: string; labels: Record<Locale, string> }>;

const countryCodeOptions = [
  {
    value: "+1",
    labels: { ko: "미국 / 캐나다", en: "United States / Canada", ja: "アメリカ / カナダ", "zh-cn": "美国 / 加拿大", "zh-tw": "美國 / 加拿大" },
  },
  {
    value: "+44",
    labels: { ko: "영국", en: "United Kingdom", ja: "イギリス", "zh-cn": "英国", "zh-tw": "英國" },
  },
  {
    value: "+33",
    labels: { ko: "프랑스", en: "France", ja: "フランス", "zh-cn": "法国", "zh-tw": "法國" },
  },
  {
    value: "+49",
    labels: { ko: "독일", en: "Germany", ja: "ドイツ", "zh-cn": "德国", "zh-tw": "德國" },
  },
  {
    value: "+39",
    labels: { ko: "이탈리아", en: "Italy", ja: "イタリア", "zh-cn": "意大利", "zh-tw": "義大利" },
  },
  {
    value: "+34",
    labels: { ko: "스페인", en: "Spain", ja: "スペイン", "zh-cn": "西班牙", "zh-tw": "西班牙" },
  },
  {
    value: "+31",
    labels: { ko: "네덜란드", en: "Netherlands", ja: "オランダ", "zh-cn": "荷兰", "zh-tw": "荷蘭" },
  },
  {
    value: "+61",
    labels: { ko: "호주", en: "Australia", ja: "オーストラリア", "zh-cn": "澳大利亚", "zh-tw": "澳洲" },
  },
  {
    value: "+64",
    labels: { ko: "뉴질랜드", en: "New Zealand", ja: "ニュージーランド", "zh-cn": "新西兰", "zh-tw": "紐西蘭" },
  },
  {
    value: "+86",
    labels: { ko: "중국 본토", en: "China Mainland", ja: "中国本土", "zh-cn": "中国大陆", "zh-tw": "中國大陸" },
  },
  {
    value: "+852",
    labels: { ko: "홍콩", en: "Hong Kong", ja: "香港", "zh-cn": "香港", "zh-tw": "香港" },
  },
  {
    value: "+886",
    labels: { ko: "대만", en: "Taiwan", ja: "台湾", "zh-cn": "台湾", "zh-tw": "台灣" },
  },
  {
    value: "+81",
    labels: { ko: "일본", en: "Japan", ja: "日本", "zh-cn": "日本", "zh-tw": "日本" },
  },
  {
    value: "+82",
    labels: { ko: "한국", en: "South Korea", ja: "韓国", "zh-cn": "韩国", "zh-tw": "韓國" },
  },
] satisfies Array<{ value: string; labels: Record<Locale, string> }>;

const defaultCountryCodeByLocale = {
  ko: "+82",
  en: "+1",
  ja: "+81",
  "zh-cn": "+86",
  "zh-tw": "+852",
} satisfies Record<Locale, string>;

const initialValues = {
  date: "",
  timeSlot: "",
  partySize: 2,
  name: "",
  email: "",
  countryCode: "+82",
  phone: "",
  occasionType: "hosted-dinner",
  notes: "",
};

type ReservationFormProps = {
  policy: string;
};

export function ReservationForm({ policy }: ReservationFormProps) {
  const locale = useLocale();
  const t = useTranslations();
  const [values, setValues] = useState(() => ({
    ...initialValues,
    countryCode: defaultCountryCodeByLocale[locale as Locale],
  }));
  const [availability, setAvailability] = useState<AvailabilityResponse | null>(null);
  const [status, setStatus] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [availabilityLoading, setAvailabilityLoading] = useState(false);
  const [depositQuote, setDepositQuote] = useState<DepositQuote | null>(null);

  const canCheck = useMemo(() => Boolean(values.date && values.partySize), [values.date, values.partySize]);
  const canSubmit = useMemo(
    () =>
      Boolean(
        values.date &&
          values.timeSlot &&
          values.partySize &&
          values.name &&
          values.email &&
          values.countryCode &&
          values.phone
      ),
    [values]
  );
  const depositText = depositQuote
    ? formatCurrencyAmountForLocale(locale as Locale, depositQuote.amount, depositQuote.currency)
    : formatCurrencyForLocale(locale as Locale, depositAmount);
  const exchangeRateNote = depositQuote?.exchangeRateNote ?? getExchangeRateNote(locale as Locale);

  function resetSelectedSlot() {
    setAvailability(null);
    setStatus("");
    setValues((prev) => ({ ...prev, timeSlot: "" }));
  }

  async function loadAvailability(signal?: AbortSignal) {
    const response = await fetch(
      backendUrl(`/api/availability?date=${values.date}&partySize=${values.partySize}&locale=${locale}`),
      { signal }
    );
    if (!response.ok) {
      throw new Error("Unable to load availability");
    }

    return unwrapApiResult((await response.json()) as ApiResult<AvailabilityResponse>);
  }

  async function loadDepositQuote(signal?: AbortSignal) {
    const response = await fetch(backendUrl(`/api/pricing/deposit?locale=${locale}`), { signal });
    if (!response.ok) {
      throw new Error("Unable to load deposit quote");
    }

    return unwrapApiResult((await response.json()) as ApiResult<DepositQuote>);
  }

  async function handleAvailability() {
    if (!canCheck) {
      setStatus(t("booking.checkFirst"));
      return;
    }
    setAvailabilityLoading(true);
    setStatus("");
    try {
      const data = await loadAvailability();
      setAvailability(data);
      if (!data.slots.length) {
        setStatus(t("booking.noSlots"));
      }
    } catch {
      setStatus(t("booking.availabilityError"));
    } finally {
      setAvailabilityLoading(false);
    }
  }

  useEffect(() => {
    const controller = new AbortController();

    loadDepositQuote(controller.signal)
      .then(setDepositQuote)
      .catch((error: Error) => {
        if (error.name !== "AbortError") {
          setDepositQuote(null);
        }
      });

    return () => controller.abort();
  }, [locale]);

  useEffect(() => {
    if (!canCheck) {
      setAvailability(null);
      return;
    }

    const controller = new AbortController();
    setAvailabilityLoading(true);
    setStatus("");

    loadAvailability(controller.signal)
      .then((data) => {
        setAvailability(data);
        if (!data.slots.length) {
          setStatus(t("booking.noSlots"));
        }
      })
      .catch((error: Error) => {
        if (error.name !== "AbortError") {
          setStatus(t("booking.availabilityError"));
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setAvailabilityLoading(false);
        }
      });

    return () => controller.abort();
  }, [canCheck, locale, values.date, values.partySize]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!values.timeSlot) {
      setStatus(t("booking.needSlot"));
      return;
    }
    setLoading(true);
    setStatus("");
    try {
      const response = await fetch(backendUrl("/api/reservations"), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          locale,
          ...values,
          partySize: Number(values.partySize),
        }),
      });

      const result = (await response.json()) as ApiResult<{ checkoutUrl?: string }>;
      if (!response.ok || result.code !== 1 || !result.data?.checkoutUrl) {
        setStatus(result.msg ?? t("booking.unableToCreate"));
        return;
      }

      window.location.assign(result.data.checkoutUrl);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="reservation-shell">
      <form className="reservation-form" onSubmit={handleSubmit}>
        <div className="form-grid">
          <label>
            <span>{t("booking.date")}</span>
            <input
              type="date"
              value={values.date}
              onChange={(event) => {
                resetSelectedSlot();
                setValues((prev) => ({ ...prev, date: event.target.value }));
              }}
              required
            />
          </label>
          <label>
            <span>{t("booking.partySize")}</span>
            <input
              type="number"
              min={1}
              max={12}
              value={values.partySize}
              onChange={(event) => {
                resetSelectedSlot();
                setValues((prev) => ({ ...prev, partySize: Number(event.target.value) }));
              }}
              required
            />
          </label>
        </div>
        <button
          type="button"
          className="button-secondary"
          onClick={handleAvailability}
          disabled={loading || availabilityLoading || !canCheck}
        >
          {availabilityLoading ? t("booking.loadingSlots") : t("booking.availability")}
        </button>
        {!canCheck ? <p className="form-hint">{t("booking.checkFirst")}</p> : null}
        {availability ? (
          <div className="slot-grid">
            {availability.slots.map((slot) => (
              <button
                key={slot.time}
                type="button"
                className={values.timeSlot === slot.time ? "slot-button is-selected" : "slot-button"}
                onClick={() => setValues((prev) => ({ ...prev, timeSlot: slot.time }))}
              >
                <strong>{slot.time}</strong>
                <span>{t("booking.seatsLeft", { count: slot.remainingCapacity })}</span>
              </button>
            ))}
          </div>
        ) : null}
        <div className="form-grid">
          <label>
            <span>{t("booking.name")}</span>
            <input
              value={values.name}
              onChange={(event) => setValues((prev) => ({ ...prev, name: event.target.value }))}
              required
            />
          </label>
          <label>
            <span>{t("booking.email")}</span>
            <input
              type="email"
              value={values.email}
              onChange={(event) => setValues((prev) => ({ ...prev, email: event.target.value }))}
              required
            />
          </label>
          <label>
            <span>{t("booking.countryCode")}</span>
            <select
              value={values.countryCode}
              onChange={(event) => setValues((prev) => ({ ...prev, countryCode: event.target.value }))}
              required
            >
              {countryCodeOptions.map((option) => (
                <option key={`${option.value}-${option.labels.en}`} value={option.value}>
                  {option.labels[locale as Locale]} {option.value}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span>{t("booking.phone")}</span>
            <input
              value={values.phone}
              onChange={(event) => setValues((prev) => ({ ...prev, phone: event.target.value }))}
              required
            />
          </label>
          <label>
            <span>{t("booking.occasion")}</span>
            <select
              value={values.occasionType}
              onChange={(event) => setValues((prev) => ({ ...prev, occasionType: event.target.value }))}
            >
              {occasionOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.labels[locale as Locale]}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span>{t("booking.time")}</span>
            <select
              value={values.timeSlot}
              onChange={(event) => setValues((prev) => ({ ...prev, timeSlot: event.target.value }))}
              disabled={availabilityLoading || !availability?.slots.length}
              required
            >
              <option value="">
                {availabilityLoading ? t("booking.loadingSlots") : t("booking.selectSlotPlaceholder")}
              </option>
              {availability?.slots.map((slot) => (
                <option key={slot.time} value={slot.time}>
                  {slot.time} - {t("booking.seatsLeft", { count: slot.remainingCapacity })}
                </option>
              ))}
            </select>
          </label>
        </div>
        <label>
          <span>{t("booking.notes")}</span>
          <textarea
            rows={4}
            value={values.notes}
            onChange={(event) => setValues((prev) => ({ ...prev, notes: event.target.value }))}
            placeholder={t("booking.notesPlaceholder")}
          />
        </label>
        <p className="muted">
          {t("booking.deposit")} {depositText}. {policy}
        </p>
        <p className="muted">{exchangeRateNote}</p>
        {canCheck && !values.timeSlot ? <p className="form-hint">{t("booking.needSlot")}</p> : null}
        {status ? <p className="status-text">{status}</p> : null}
        <button type="submit" className="button-primary" disabled={loading || !canSubmit}>
          {t("booking.submit")}
        </button>
      </form>
      <aside className="reservation-aside">
        <p className="eyebrow">{t("booking.flowLabel")}</p>
        <h3>{t("booking.flowTitle")}</h3>
        <ul className="bullet-list">
          <li>{t("booking.flowChoose")}</li>
          <li>{t("booking.flowDeposit", { amount: depositText })}</li>
          <li>{t("booking.flowEmail")}</li>
        </ul>
      </aside>
    </div>
  );
}
