import operatorData from "@/lib/operator.json";

/**
 * Operator identity block for AdSense and e-commerce disclosure.
 * The values are legal identity from lib/operator.json, not translatable UI copy:
 * Korean pages render the registered Korean form, other locales the English form.
 */
export function OperatorLegal({ locale, className = "footer__operator" }: { locale: string; className?: string }) {
  const lines = locale === "ko" ? operatorData.ko.lines : operatorData.en.lines;
  return (
    <div className={className}>
      {lines.map((line) => (
        <p className="footer__operator-line" key={line}>{line}</p>
      ))}
    </div>
  );
}
