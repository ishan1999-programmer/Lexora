import dayjs from "dayjs";

type FormatType = "date" | "time";

export function formatDate(date: Date | string, type: FormatType = "date") {
  const createdAt = dayjs(date);

  if (createdAt.isSame(dayjs(), "day")) {
    return type === "date" ? "Today" : `Today, ${createdAt.format("h:mm A")}`;
  }

  if (createdAt.isSame(dayjs().subtract(1, "day"), "day")) {
    return type === "date"
      ? "Yesterday"
      : `Yesterday, ${createdAt.format("h:mm A")}`;
  }

  return type === "date"
    ? createdAt.format("MMM D, YYYY")
    : createdAt.format("MMM D, h:mm A");
}
