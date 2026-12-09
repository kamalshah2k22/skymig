import { placeholder } from "@/schemas/common";
import type { Value } from "@/schemas/company";

const v = placeholder("Owner to confirm company values.");

export const values: Value[] = [
  {
    title: "Candour",
    body: "We tell clients what we see in their file, including the parts they may not want to hear.",
    meta: v,
  },
  {
    title: "Accuracy",
    body: "Every form and document is checked against the others before anything is submitted.",
    meta: v,
  },
  {
    title: "Ownership",
    body: "One adviser knows your case from the first call to the final decision.",
    meta: v,
  },
  {
    title: "Respect",
    body: "Moving or travelling abroad is personal. We treat every case with care and discretion.",
    meta: v,
  },
];
