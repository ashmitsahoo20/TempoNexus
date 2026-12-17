import Card from "../Card";
import { Timer } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { createBlockedSite, removeBlockedSite } from "@/app/slices/blocking/blockingThunk";

function DeepFocusCard() {
  const blockedSites = useSelector((state) => state.blocking.deepFocusSites);
  const dispatch = useDispatch();

  const handleAddWebsite = async (websiteName) => {
    await dispatch(
      createBlockedSite({
        mode: "deep",
        domain: websiteName,
      }),
    ).unwrap();
  };

  const handleremoveWebsite = async (websiteName) => {
    await dispatch(
      removeBlockedSite({
        mode: "deep",
        domain: websiteName,
      }),
    ).unwrap();
  };

  return (
    <div className="w-full bg-surface shadow-primary p-4 sm:p-6 lg:p-8 border border-border-default rounded-2xl border-t-4 sm:border-t-6 border-t-accent-indigo">
      <Card
        icon={<Timer className="size-5 sm:size-6 lg:size-7 text-accent-indigo" />}
        heading="Deep Focus"
        content="High intensity mode for deep work. Blocked only during Deep Focus sessions."
        dispatcher={handleAddWebsite}
        selector={blockedSites}
        deleter={handleremoveWebsite}
      />
    </div>
  );
}

export default DeepFocusCard;