import { ShieldCheck, WifiOff, Zap } from "lucide-react";

const TRUST_FEATURES = [
  { icon: ShieldCheck, label: "100% On-Device" },
  { icon: Zap, label: "Zero Uploads" },
  { icon: WifiOff, label: "Works Offline" },
] as const;

interface IntroProps {
  titleLead?: string;
  titleAccent?: string;
  subtitle?: string;
}

const Intro = ({
  titleLead = "Compress Images Online",
  titleAccent = "100% locally on your device",
  subtitle = "Free client-side JPG, PNG & WebP image compressor with Target KB mode, EXIF removal, and batch ZIP export. Zero server uploads.",
}: IntroProps) => {
  return (
    <section className="pt-8 pb-6 text-center sm:pt-10 sm:pb-8">
      <h1 className="mx-auto max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl lg:text-[2.65rem] lg:leading-[1.15]">
        {titleLead}{" "}
        <span className="from-brand to-success bg-gradient-to-r bg-clip-text text-transparent">
          {titleAccent}
        </span>
      </h1>

      <p className="text-muted-foreground mx-auto mt-3 max-w-xl text-sm leading-relaxed sm:text-base">
        {subtitle}
      </p>

      <div className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
        {TRUST_FEATURES.map(({ icon: Icon, label }) => (
          <span
            key={label}
            className="text-muted-foreground inline-flex items-center gap-1.5 text-xs font-medium"
          >
            <Icon className="text-brand size-3.5" aria-hidden="true" />
            {label}
          </span>
        ))}
      </div>
    </section>
  );
};

export default Intro;
