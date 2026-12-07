import dayjs from "dayjs";

export function formatDate(date: Date | string) {
  const createdAt = dayjs(date);

  if (createdAt.isSame(dayjs(), "day")) {
    return "Today";
  }

  if (createdAt.isSame(dayjs().subtract(1, "day"), "day")) {
    return "Yesterday";
  }

  return createdAt.format("MMM D, YYYY");
}
