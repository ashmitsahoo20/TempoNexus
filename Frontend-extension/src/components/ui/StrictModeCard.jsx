import Card from "../Card";
import { LockKeyhole } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { createBlockedSite, removeBlockedSite } from "@/app/slices/blocking/blockingThunk";

function StrictModeCard() {
  const blockedSites = useSelector((state) => state.blocking.strictWhitelist);
  const dispatch = useDispatch();

  const handleAddWebsite = async (websiteName) => {
    await dispatch(
      createBlockedSite({
        mode: "strict",
        domain: websiteName,
      }),
    ).unwrap();
  };

  const handleremoveWebsite = async (websiteName) => {
    await dispatch(
      removeBlockedSite({
        mode: "strict",
        domain: websiteName,
      }),
    ).unwrap();
  };

  return (
    <div className="w-full bg-surface shadow-primary p-4 sm:p-6 lg:p-8 border border-border-default rounded-2xl border-t-4 sm:border-t-6 border-t-danger">
      <Card
        icon={<LockKeyhole className="size-5 sm:size-6 lg:size-7 text-danger" />}
        heading="Strict Mode"
        content="Total lockdown. Only whitelisted essential sites are allowed."
        dispatcher={handleAddWebsite}
        selector={blockedSites}
        deleter={handleremoveWebsite}
      />
    </div>
  );
}

export default StrictModeCard;