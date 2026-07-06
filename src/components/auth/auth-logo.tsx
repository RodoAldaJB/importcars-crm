import Image from "next/image";

// Brand mark shown at the top of every auth-flow screen (login, signup,
// forgot-password, join). The logo file has its own black background
// baked in, so the wrapper card is black too — otherwise a mismatched
// edge would show around the image on light mode.
export function AuthLogo() {
  return (
    <div className="mb-6 flex justify-center">
      <div className="flex items-center justify-center rounded-2xl bg-black px-8 py-5 shadow-sm">
        <Image
          src="/assets/logo-import-cars.jpeg"
          alt="Importcars CRM"
          width={1080}
          height={1080}
          priority
          className="h-auto w-[170px] rounded-lg"
        />
      </div>
    </div>
  );
}
