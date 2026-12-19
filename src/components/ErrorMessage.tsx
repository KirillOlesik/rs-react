export function ErrorMessage({ message }: { message: string }) {
  return (
    <div role="alert" aria-live="polite">
      Ошибка: {message}
    </div>
  );
}
