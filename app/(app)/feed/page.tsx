
import AddOrg from "@/components/org/AddOrg";
import OrgCard from "@/components/org/OrgCard";


export default function Page() {
  return (<div className="w-full max-w-sm px-6 py-10">
    <div className="flex w-full max-w-sm py-10 justify-between">
      <img src="/logos/settings_icon.svg" alt="settings image" width={44} height={44}/>
      <img src="/images/jordan-pfp.jpg"  alt="profile image" width={44} height={44} className="rounded-full"
      />

    </div>
    <label className=""> Jouw Groepen </label>
    <div className="flex flex-col mx-auto max-w-screen gap-3 py-6">
      <OrgCard name="monkey" imgUrl="/images/monkey.jpg" />
      <OrgCard name="eyes" imgUrl="/images/eyes.jpg" />
    </div>
    <label className=""> Maak uw Eigen Organisatie </label>
    <div className="flex flex-col w-full gap-3 py-6">
      <AddOrg name="Start an Organisation"/>
    </div>
  </div>)
}
