import { useState } from "react";
import avatarImage from "../assets/images/avatar.png";
import cameraIcon from "../assets/images/camera-icon.png";
import { ACCOUNT, IMAGE_ALT } from "../constants/content";

export default function AccountSettingsPage() {
  const [showAvatar, setShowAvatar] = useState(true);
  const [showCameraIcon, setShowCameraIcon] = useState(true);

  return (
    <main className="min-h-screen bg-surface font-rubik">
      <section className="mx-auto min-h-screen max-w-[375px] bg-surface">
        <header className="flex h-[68px] w-full items-center bg-white px-4 shadow-sm">
          <h1 className="text-[18px] capitalize text-dark">{ACCOUNT.title}</h1>
        </header>

        <section className="bg-surface px-5 pb-6 pt-6">
          <div className="flex">
            <div className="relative h-[76px] w-[76px] shrink-0 rounded-full bg-muted">
              {showAvatar ? (
                <img
                  src={avatarImage}
                  alt={IMAGE_ALT.profile}
                  className="h-[76px] w-[76px] rounded-full object-cover"
                  onError={() => setShowAvatar(false)}
                />
              ) : null}
              {showCameraIcon ? (
                <img
                  src={cameraIcon}
                  alt={IMAGE_ALT.changePhoto}
                  className="absolute bottom-0 right-0 h-[23px] w-[21px] object-contain"
                  onError={() => setShowCameraIcon(false)}
                />
              ) : null}
            </div>
            <div className="ml-4 flex flex-col justify-center">
              <h2 className="text-[15px] font-medium capitalize text-dark">{ACCOUNT.name}</h2>
              <p className="text-[14px] capitalize text-dark">{ACCOUNT.email}</p>
            </div>
          </div>
          <div className="mt-4 border-b border-dashed border-muted" />
        </section>

        <p className="px-5 pt-4 text-[14px] capitalize leading-[22px] text-dark">{ACCOUNT.bio}</p>
      </section>
    </main>
  );
}
