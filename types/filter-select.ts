export interface FilterSelectProps<T> {
  label: string;
  value: T;
  onChange: (value: T) => void;
  items: { label: string; value: T }[];
}
