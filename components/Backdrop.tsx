export default function Backdrop() {
  return (
    <>
      <div className="fixed rounded-full blur-[120px] pointer-events-none z-0 opacity-50 w-[520px] h-[520px] -top-[180px] -left-[140px] bg-teal/[0.13]" />
      <div className="fixed rounded-full blur-[120px] pointer-events-none z-0 opacity-50 w-[460px] h-[460px] top-[22%] -right-[180px] bg-violet/[0.13]" />
      <div
        className="fixed inset-0 z-0 pointer-events-none opacity-[0.55]"
        style={{
          backgroundImage:
            "linear-gradient(#1D2534 1px, transparent 1px), linear-gradient(90deg, #1D2534 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage: "radial-gradient(ellipse 90% 55% at 50% 0%, #000 30%, transparent 78%)",
          WebkitMaskImage: "radial-gradient(ellipse 90% 55% at 50% 0%, #000 30%, transparent 78%)",
        }}
      />
    </>
  );
}
