import PagesLayout from "../components/PagesLayout";
import UserProfileCard from "../components/UserProfileCard";

function Page() {
  return (
    <div className="">
      <PagesLayout page="User Profile" />

      <UserProfileCard />
    </div>
  );
}

export default Page;
