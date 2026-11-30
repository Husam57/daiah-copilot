import Image from "next/image";
import { cn } from "@/lib/utils";

/** أيقونة الكتاب المفتوح (مُبقاة للتوافق). */
export function BookIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <path d="M2 4h6a4 4 0 0 1 4 4v12a3 3 0 0 0-3-3H2z" />
      <path d="M22 4h-6a4 4 0 0 0-4 4v12a3 3 0 0 1 3-3h7z" />
    </svg>
  );
}

/** علامة المنصة المصغرة (الشعار المفرغ). */
export function BrandMark({ className }: { className?: string }) {
  return (
    <Image
      src="/brand/logo-mark.png"
      alt=""
      width={512}
      height={512}
      aria-hidden
      className={cn("size-[34px] shrink-0 object-contain", className)}
    />
  );
}

/** الشعار العريض للشريط العلوي (مكان الاسم في الموقع). */
export function WideBrandLogo({ alt = "رفيق الداعية", className }: { alt?: string; className?: string }) {
  return (
    <Image
      src="/brand/logo-wide.png"
      alt={alt}
      width={823}
      height={180}
      priority
      className={cn("h-10 w-auto object-contain sm:h-11", className)}
    />
  );
}

/** الشعار الرئيسي الكبير لقسم البداية. */
export function MainBrandLogo({ alt = "رفيق الداعية", className }: { alt?: string; className?: string }) {
  return (
    <Image
      src="/brand/logo-main.png"
      alt={alt}
      width={759}
      height={734}
      priority
      className={cn("h-auto w-full max-w-[320px] object-contain", className)}
    />
  );
}

export function Brand({ subtitle }: { subtitle?: string }) {
  return (
    <span className="flex min-w-0 items-center gap-2.5">
      <BrandMark className="size-9" />
      <span className="flex min-w-0 flex-col">
        <span className="truncate text-[17px] font-extrabold leading-6 text-primary-700">رفيق الداعية</span>
        {subtitle && <span className="truncate text-xs text-text-muted">{subtitle}</span>}
      </span>
    </span>
  );
}
